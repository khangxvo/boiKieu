export default function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] rounded-2xl px-6 py-4 bg-white shadow-md border border-amber-200">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">🔮</span>
          <span className="font-semibold text-sm text-amber-700">Bói Kiều Oracle</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Consulting the verses</span>
          <div className="flex gap-1">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
          </div>
        </div>
      </div>
    </div>
  );
}
