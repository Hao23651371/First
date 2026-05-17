'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';
import { useAuth } from '@/hooks/useAuth';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_QUESTIONS = [
  '🍎 Táo nào ngon nhất hiện tại?',
  '🎁 Gợi ý trái cây làm quà tặng',
  '🚚 Phí giao hàng như thế nào?',
  '💰 Có mã giảm giá không?',
  '🥝 Trái cây nào tốt cho sức khỏe?',
  '📦 Chính sách đổi trả ra sao?',
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-0.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full bg-green-400"
          style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
        />
      ))}
      <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }`}</style>
    </div>
  );
}

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 ${isUser ? 'order-1' : ''}`}>
        {isUser ? (
          <div className="grid h-9 w-9 place-items-center rounded-full bg-green-700 text-sm font-bold text-white shadow">
            Tôi
          </div>
        ) : (
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-green-600 shadow">
            <span className="text-lg">🍃</span>
          </div>
        )}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[78%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
            isUser
              ? 'rounded-tr-sm bg-green-700 text-white'
              : 'rounded-tl-sm bg-white text-neutral-800 ring-1 ring-neutral-100'
          }`}
          style={{ whiteSpace: 'pre-wrap' }}
        >
          {msg.content}
        </div>
        <span className="px-1 text-[10px] text-neutral-400">
          {msg.timestamp.toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Xin chào${user?.name ? ` ${user.name}` : ''}! 👋 Tôi là trợ lý AI của Fresh Fruit.\n\nTôi có thể giúp bạn:\n• Tư vấn chọn trái cây phù hợp\n• Tìm hiểu nguồn gốc, dinh dưỡng\n• Hỏi về đơn hàng, giao hàng\n• Gợi ý combo quà tặng\n\nBạn muốn hỏi gì hôm nay? 🍎`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [noApiKey, setNoApiKey] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsStreaming(true);

      const assistantId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          content: '',
          timestamp: new Date(),
        },
      ]);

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
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content:
                      '⚠️ Chưa cấu hình API key. Vui lòng thêm ANTHROPIC_API_KEY vào file .env.local và khởi động lại server.',
                  }
                : m
            )
          );
          return;
        }

        if (!res.ok || !res.body) throw new Error('API error');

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
              const parsed = JSON.parse(data) as {
                text?: string;
                error?: string;
              };
              if (parsed.error) throw new Error(parsed.error);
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
              // ignore parse errors
            }
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    m.content || '❌ Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!',
                }
              : m
          )
        );
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
        inputRef.current?.focus();
      }
    },
    [isStreaming, messages]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleStop = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-new',
        role: 'assistant',
        content: 'Cuộc trò chuyện mới bắt đầu! Tôi có thể giúp gì cho bạn? 🍃',
        timestamp: new Date(),
      },
    ]);
  };

  const lastAssistantMsg = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant');
  const showTyping = isStreaming && lastAssistantMsg?.content === '';

  return (
    <SiteShell>
      <div className="mx-auto flex h-[calc(100vh-72px)] max-w-3xl flex-col px-4 py-4 sm:px-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-green-100 bg-white px-5 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-green-600 shadow">
              <span className="text-2xl">🍃</span>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
            </div>
            <div>
              <h1 className="font-bold text-neutral-900">Fresh Fruit AI</h1>
              <p className="text-xs text-green-600">
                Trợ lý mua sắm thông minh • Luôn sẵn sàng
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearChat}
              className="rounded-xl border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600 transition hover:bg-neutral-50"
            >
              Xóa chat
            </button>
            <Link
              href="/products"
              className="rounded-xl bg-green-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-800"
            >
              Xem sản phẩm
            </Link>
          </div>
        </div>

        {/* API Key Warning */}
        {noApiKey && (
          <div className="mb-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm">
            <p className="font-semibold text-amber-800">
              ⚙️ Cần cấu hình API Key
            </p>
            <p className="mt-1 text-amber-700">
              Thêm dòng sau vào file{' '}
              <code className="rounded bg-amber-100 px-1">.env.local</code>:
            </p>
            <code className="mt-1 block rounded-lg bg-amber-100 px-3 py-2 text-xs text-amber-900">
              ANTHROPIC_API_KEY=sk-ant-api03-...
            </code>
            <p className="mt-1 text-xs text-amber-600">
              Lấy API key tại{' '}
              <span className="font-mono">console.anthropic.com</span>
            </p>
          </div>
        )}

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto rounded-2xl border border-neutral-100 bg-neutral-50 p-4 shadow-inner">
          <div className="space-y-5">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}

            {/* Typing indicator */}
            {showTyping && (
              <div className="flex gap-3">
                <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-green-600 shadow">
                  <span className="text-lg">🍃</span>
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm ring-1 ring-neutral-100">
                  <TypingDots />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Quick questions */}
        {messages.length <= 2 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                disabled={isStreaming}
                className="rounded-full border border-green-200 bg-white px-3 py-1.5 text-xs font-medium text-green-700 transition hover:border-green-400 hover:bg-green-50 disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input area */}
        <div className="mt-3 flex items-end gap-2 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm focus-within:border-green-400 focus-within:shadow-md transition">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Hỏi tôi về trái cây, đơn hàng, khuyến mãi... (Enter để gửi)"
            rows={1}
            disabled={isStreaming && !abortRef.current}
            className="flex-1 resize-none bg-transparent px-2 py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
            style={{ maxHeight: '120px', overflowY: 'auto' }}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = 'auto';
              el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
            }}
          />
          {isStreaming ? (
            <button
              onClick={handleStop}
              className="flex-shrink-0 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              ■ Dừng
            </button>
          ) : (
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              className="flex-shrink-0 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-40"
            >
              Gửi ↗
            </button>
          )}
        </div>
        <p className="mt-2 text-center text-[11px] text-neutral-400">
          Shift+Enter để xuống dòng • AI có thể mắc lỗi, hãy kiểm tra thông tin
          quan trọng
        </p>
      </div>
    </SiteShell>
  );
}
