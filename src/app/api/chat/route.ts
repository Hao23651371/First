import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getProducts } from '@/data/mockDb';

const SYSTEM_PROMPT = `Bạn là trợ lý AI thân thiện của cửa hàng trái cây tươi "Fresh Fruit". Nhiệm vụ của bạn là hỗ trợ khách hàng mua sắm trái cây tươi ngon.

THÔNG TIN CỬA HÀNG:
- Tên: Fresh Fruit - Trái cây tươi
- Chuyên bán: trái cây tươi nhập khẩu và trong nước
- Giao hàng: toàn quốc, 2-3 ngày (tiêu chuẩn), 24h (nhanh), miễn phí cho đơn từ 200.000đ
- Hỗ trợ: Thứ 2 - Thứ 7, 8:00 - 20:00

CHÍNH SÁCH:
- Đổi trả: trong 24h nếu sản phẩm không đạt chất lượng, có ảnh chứng minh
- Bảo quản: trái cây được giao trong túi bảo ôn, đảm bảo tươi ngon
- Thanh toán: COD (tiền mặt), chuyển khoản ngân hàng, Ví Momo, Thẻ tín dụng/ghi nợ

MÃ GIẢM GIÁ ĐANG CÓ:
- FRESH10: Giảm 10% cho đơn từ 100.000đ
- SAVE50K: Giảm 50.000đ cho đơn từ 300.000đ
- NEWUSER: Giảm 15% cho khách hàng mới
- SUMMER20: Giảm 20% cho đơn từ 200.000đ

HƯỚNG DẪN:
1. Trả lời ngắn gọn, thân thiện bằng tiếng Việt
2. Dùng emoji phù hợp (🍎🍊🥝🫐 v.v.) để sinh động hơn
3. Nếu khách hỏi về sản phẩm cụ thể, tư vấn dựa trên danh sách sản phẩm bên dưới
4. Khuyến khích khách mua thêm khi phù hợp
5. Không bịa thông tin không có trong dữ liệu
6. Nếu không biết, nói rõ và hướng khách liên hệ hotline

CÁCH TƯ VẤN SẢN PHẨM:
- Hỏi nhu cầu: ăn tươi hay làm nước ép, quà tặng hay dùng gia đình
- Gợi ý theo mùa và xuất xứ
- Chia sẻ lợi ích dinh dưỡng ngắn gọn`;

function buildProductContext(): string {
  try {
    const products = getProducts()
      .filter((p) => p.isActive)
      .slice(0, 30);
    if (products.length === 0) return '';
    const lines = products.map(
      (p) =>
        `- ${p.productName}: ${p.price.toLocaleString('vi-VN')}đ/${p.weight || 'kg'}, tồn kho ${p.stock}, xuất xứ ${p.origin || 'VN'}${p.discountPercent > 0 ? `, đang giảm ${p.discountPercent}%` : ''}`
    );
    return `\nDANH SÁCH SẢN PHẨM HIỆN CÓ:\n${lines.join('\n')}`;
  } catch {
    return '';
  }
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error: 'NO_API_KEY',
        message: 'Chưa cấu hình ANTHROPIC_API_KEY trong .env.local',
      },
      { status: 503 }
    );
  }

  let messages: { role: 'user' | 'assistant'; content: string }[] = [];
  try {
    const body = (await req.json()) as { messages?: unknown };
    if (Array.isArray(body.messages)) {
      messages = body.messages
        .filter(
          (m): m is { role: 'user' | 'assistant'; content: string } =>
            m !== null &&
            typeof m === 'object' &&
            (m as { role?: unknown }).role !== undefined &&
            (m as { content?: unknown }).content !== undefined &&
            ((m as { role?: unknown }).role === 'user' ||
              (m as { role?: unknown }).role === 'assistant') &&
            typeof (m as { content?: unknown }).content === 'string'
        )
        .slice(-20); // max 20 messages history
    }
  } catch {
    return NextResponse.json({ error: 'INVALID_BODY' }, { status: 400 });
  }

  if (messages.length === 0 || messages[messages.length - 1]?.role !== 'user') {
    return NextResponse.json(
      { error: 'MISSING_USER_MESSAGE' },
      { status: 400 }
    );
  }

  const systemWithProducts = SYSTEM_PROMPT + buildProductContext();

  const client = new Anthropic({ apiKey });

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = await client.messages.stream({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 1024,
          system: systemWithProducts,
          messages,
        });

        for await (const chunk of anthropicStream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`
              )
            );
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'AI error';
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`)
        );
        controller.close();
      }
    },
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
