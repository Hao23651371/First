'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface QuickMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

// ─── Demo mode: trả lời khi chưa có API key ───────────────────────────────────
function getDemoReply(text: string): string {
  const q = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  if (/ta[oô]|apple/.test(q))
    return '🍎 Táo đang có:\n• Táo Gala Mỹ – 85.000đ/kg\n• Táo Envy New Zealand – 120.000đ/kg\n• Táo Fuji Nhật – 95.000đ/kg\n\nTáo Gala đang HOT nhất tuần này!';
  if (/cam|orange/.test(q))
    return '🍊 Cam tươi đang có:\n• Cam Sành miền Tây – 45.000đ/kg\n• Cam Navel Úc – 75.000đ/kg\n\nCam Sành đang mùa, rất ngon và ngọt!';
  if (/xoai|mango/.test(q))
    return '🥭 Xoài đang có:\n• Xoài cát Hòa Lộc – 65.000đ/kg\n• Xoài Thái – 55.000đ/kg\n\nXoài cát Hòa Lộc là đặc sản, thơm và ngọt!';
  if (/nho|grape/.test(q))
    return '🍇 Nho đang có:\n• Nho đen Mỹ – 150.000đ/kg\n• Nho xanh không hạt Úc – 135.000đ/kg\n\nNho nhập khẩu tươi về mỗi ngày!';
  if (/ma[hn]g|giam gia|coupon|voucher|khuyen mai/.test(q))
    return '🎁 Mã giảm giá hiện có:\n• FRESH10 – Giảm 10% (đơn từ 100k)\n• SAVE50K – Giảm 50.000đ (đơn từ 300k)\n• NEWUSER – Giảm 15% cho khách mới\n• SUMMER20 – Giảm 20% (đơn từ 200k)\n\nNhập mã tại trang thanh toán nhé!';
  if (/giao hang|ship|phi van chuyen|bao lau/.test(q))
    return '🚚 Phí & thời gian giao hàng:\n• Tiêu chuẩn: 30.000đ – 2-3 ngày\n• Nhanh: 50.000đ – trong 24h\n• Miễn phí: Đơn từ 200.000đ\n\nGiao toàn quốc, đóng gói bảo ôn đảm bảo tươi!';
  if (/doi tra|hoan tien|refund|bao hanh/.test(q))
    return '🔄 Chính sách đổi trả:\n• Đổi trả trong 24h nếu sản phẩm không đạt chất lượng\n• Cần cung cấp ảnh chứng minh\n• Hoàn tiền hoặc gửi lại sản phẩm mới\n\nLiên hệ hotline để được hỗ trợ nhanh nhất!';
  if (/thanh toan|payment|tra gop/.test(q))
    return '💳 Phương thức thanh toán:\n• COD – Tiền mặt khi nhận hàng\n• Chuyển khoản ngân hàng\n• Ví Momo\n• Thẻ Visa/Mastercard\n\nAn toàn và bảo mật 100%!';
  if (/ban nhieu nhat|pho bien|hot|ban chay/.test(q))
    return '🔥 Top sản phẩm bán chạy tuần này:\n1. 🍎 Táo Gala Mỹ\n2. 🍊 Cam Sành miền Tây\n3. 🍇 Nho đen không hạt\n4. 🥝 Kiwi xanh New Zealand\n5. 🫐 Việt quất Mỹ\n\nĐặt hàng nhanh tay nhé, hàng tươi về mỗi ngày!';
  if (/kiwi/.test(q))
    return '🥝 Kiwi New Zealand – 89.000đ/kg\n\nGiàu vitamin C, tốt cho da và hệ miễn dịch. Đang có khuyến mãi mua 2 tặng 1!';
  if (/dau tay|strawberry/.test(q))
    return '🍓 Dâu tây Đà Lạt – 75.000đ/hộp 500g\n\nDâu tươi hái mỗi ngày, chua ngọt tự nhiên. Rất thích hợp làm bánh hoặc ăn tươi!';
  if (/qua tang|gift|combo/.test(q))
    return '🎁 Gợi ý giỏ quà tặng:\n• Combo Nhập Khẩu: Táo + Nho + Lê – 350.000đ\n• Combo Nhiệt Đới: Xoài + Dứa + Ổi – 200.000đ\n• Combo Sức Khỏe: Kiwi + Việt quất + Dâu – 280.000đ\n\nCó thể đặt theo yêu cầu, giao hàng tận nơi!';
  if (/suc khoe|dinh duong|vitamin|tot cho/.test(q))
    return '💚 Trái cây tốt cho sức khỏe:\n• Vitamin C cao: Cam, Kiwi, Dâu tây\n• Chống oxy hóa: Việt quất, Nho đen\n• Tốt cho tim mạch: Táo, Lựu\n• Giảm cân: Bưởi, Thanh long\n\nTôi có thể tư vấn chi tiết hơn nếu bạn cho biết mục tiêu!';
  if (/lien he|hotline|sdt|so dien thoai/.test(q))
    return '📞 Liên hệ Fresh Fruit:\n• Hotline: 1800-FRUIT (miễn phí)\n• Email: support@freshfruit.vn\n• Giờ làm việc: T2-T7, 8:00-20:00\n• Địa chỉ: 123 Nguyễn Huệ, Q.1, TP.HCM';

  return `Cảm ơn bạn đã hỏi! 🍃\n\nTôi đang ở chế độ demo (chưa có API key). Tôi có thể trả lời các câu hỏi về:\n• Sản phẩm & giá cả\n• Mã giảm giá\n• Giao hàng & đổi trả\n• Thanh toán\n• Gợi ý sức khỏe\n\nHoặc bấm "Mở rộng" để xem hướng dẫn kích hoạt AI đầy đủ!`;
}

const SUGGESTIONS = [
  '🔥 Món nào bán nhiều nhất?',
  '🎁 Gợi ý giỏ quà tặng',
  '💰 Mã giảm giá hiện có?',
  '🚚 Phí giao hàng?',
];

export function FloatingChatButton() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<QuickMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [noApiKey, setNoApiKey] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isHidden = pathname === '/chat' || pathname.startsWith('/admin');

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      if (messages.length === 0) {
        setMessages([
          {
            id: 'welcome',
            role: 'assistant',
            content:
              'Xin chào! 👋 Tôi là trợ lý Fresh Fruit.\nTôi có thể tư vấn trái cây, giá cả, giao hàng và khuyến mãi cho bạn!',
          },
        ]);
      }
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      const userMsg: QuickMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: trimmed,
      };
      const assistantId = `a-${Date.now()}`;

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: 'assistant', content: '' },
      ]);
      setInput('');
      setIsStreaming(true);

      // Demo mode: trả lời ngay không cần API
      if (noApiKey) {
        await new Promise((r) => setTimeout(r, 600));
        const reply = getDemoReply(trimmed);
        let displayed = '';
        for (const char of reply) {
          displayed += char;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: displayed } : m
            )
          );
          await new Promise((r) => setTimeout(r, 8));
        }
        setIsStreaming(false);
        return;
      }

      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      try {
        abortRef.current = new AbortController();
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history }),
          signal: abortRef.current.signal,
        });

        if (res.status === 503) {
          setNoApiKey(true);
          const reply = getDemoReply(trimmed);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: reply } : m
            )
          );
          setIsStreaming(false);
          return;
        }

        if (!res.ok || !res.body) throw new Error('error');

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const data = line.slice(6).trim();
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data) as { text?: string };
              if (parsed.text) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.text }
                      : m
                  )
                );
              }
            } catch {
              /* ignore */
            }
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId && !m.content
                ? { ...m, content: 'Đã dừng.' }
                : m
            )
          );
        } else {
          // Fallback sang demo mode
          setNoApiKey(true);
          const reply = getDemoReply(trimmed);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: reply } : m
            )
          );
        }
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
        if (!isOpen) setHasUnread(true);
      }
    },
    [isStreaming, messages, isOpen, noApiKey]
  );

  if (isHidden) return null;

  return (
    <>
      {/* Chat popup */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-5 z-[9998] flex w-80 flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl sm:right-8 sm:w-96"
          style={{ maxHeight: 'min(520px, calc(100vh - 120px))' }}
        >
          {/* Header */}
          <div className="flex flex-shrink-0 items-center justify-between bg-gradient-to-r from-green-700 to-emerald-600 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🍃</span>
              <div>
                <p className="text-sm font-bold text-white">Fresh Fruit AI</p>
                <p className="text-[10px] text-green-100">
                  {noApiKey ? '🟡 Demo mode' : '🟢 Trợ lý mua sắm'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href="/chat"
                className="rounded-lg px-2 py-1 text-[10px] font-medium text-green-100 transition hover:bg-white/20"
              >
                Mở rộng ↗
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-white/80 transition hover:bg-white/20"
                aria-label="Đóng"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Demo mode notice */}
          {noApiKey && (
            <div className="flex-shrink-0 border-b border-amber-100 bg-amber-50 px-3 py-2 text-[10px] text-amber-700">
              ⚡ Demo mode — Đang dùng câu trả lời cố định. Thêm{' '}
              <code className="rounded bg-amber-100 px-1">
                ANTHROPIC_API_KEY
              </code>{' '}
              vào <code className="rounded bg-amber-100 px-1">.env.local</code>{' '}
              để bật AI thật.
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3">
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="mr-2 mt-1 flex-shrink-0 text-base">🍃</div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                      msg.role === 'user'
                        ? 'rounded-tr-sm bg-green-700 text-white'
                        : 'rounded-tl-sm bg-neutral-100 text-neutral-800'
                    }`}
                    style={{ whiteSpace: 'pre-wrap' }}
                  >
                    {msg.content || (
                      <span className="flex items-center gap-1">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="inline-block h-1.5 w-1.5 rounded-full bg-neutral-400"
                            style={{
                              animation: `ffbounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                            }}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          </div>

          {/* Quick suggestions — chỉ hiện khi ít tin nhắn */}
          {messages.length <= 2 && (
            <div className="flex flex-shrink-0 flex-wrap gap-1.5 border-t border-neutral-100 px-3 py-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  disabled={isStreaming}
                  className="rounded-full border border-green-200 bg-white px-2.5 py-1 text-[10px] font-medium text-green-700 transition hover:border-green-400 hover:bg-green-50 disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex flex-shrink-0 items-center gap-2 border-t border-neutral-100 bg-white px-3 py-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Nhắn tin..."
              className="flex-1 rounded-xl bg-neutral-50 px-3 py-2 text-xs outline-none placeholder:text-neutral-400 focus:bg-white focus:ring-1 focus:ring-green-400"
              disabled={isStreaming}
            />
            {isStreaming ? (
              <button
                onClick={() => abortRef.current?.abort()}
                className="flex-shrink-0 rounded-xl bg-red-500 px-2.5 py-2 text-[10px] font-bold text-white transition hover:bg-red-600"
              >
                ■
              </button>
            ) : (
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="flex-shrink-0 grid h-8 w-8 place-items-center rounded-xl bg-green-700 text-white transition hover:bg-green-800 disabled:opacity-40"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="m22 2-7 20-4-9-9-4 20-7z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-emerald-700 shadow-[0_8px_24px_rgba(22,163,74,0.45)] transition-all hover:scale-110 hover:shadow-[0_12px_30px_rgba(22,163,74,0.55)] sm:right-8"
        aria-label="Chat với AI"
      >
        {isOpen ? (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}

        {hasUnread && !isOpen && (
          <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-red-500 text-[9px] font-bold text-white">
            1
          </span>
        )}
        {!isOpen && (
          <span
            className="absolute inset-0 rounded-full bg-green-500 opacity-30"
            style={{ animation: 'ffping 2s cubic-bezier(0,0,0.2,1) infinite' }}
          />
        )}
      </button>

      <style>{`
        @keyframes ffbounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-5px)} }
        @keyframes ffping { 75%,100%{transform:scale(1.7);opacity:0} }
      `}</style>
    </>
  );
}
