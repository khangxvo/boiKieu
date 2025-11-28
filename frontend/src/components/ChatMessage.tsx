import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-6 py-4 ${
          isUser
            ? 'bg-viet-red text-white'
            : 'bg-white text-gray-800 shadow-md border border-amber-200'
        }`}
      >
        {!isUser && (
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🔮</span>
            <span className="font-semibold text-sm text-amber-700">Bói Kiều Oracle</span>
          </div>
        )}
        <div className={`prose ${isUser ? 'prose-invert' : ''} max-w-none`}>
          <div className="whitespace-pre-wrap leading-relaxed">
            {message.content}
          </div>
        </div>
        <div
          className={`text-xs mt-2 ${
            isUser ? 'text-red-100' : 'text-gray-500'
          }`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </div>
  );
}
