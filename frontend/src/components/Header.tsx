interface HeaderProps {
  onClearChat: () => void;
  hasMessages: boolean;
}

export default function Header({ onClearChat, hasMessages }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-viet-red to-red-700 text-white shadow-lg">
      <div className="px-6 py-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">Bói Kiều</h1>
            <p className="text-red-100 text-lg italic">Fortune Telling through The Tale of Kiều</p>
          </div>
          {hasMessages && (
            <button
              onClick={onClearChat}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium"
            >
              Clear Chat
            </button>
          )}
        </div>
        <div className="mt-6 text-sm text-red-100 max-w-2xl leading-relaxed">
          <p>
            Welcome to Bói Kiều, where ancient Vietnamese wisdom meets modern fortune-telling.
            Ask your questions and receive insights through verses from Nguyễn Du's masterpiece,
            <span className="italic font-semibold"> Truyện Kiều</span> (The Tale of Kiều).
          </p>
        </div>
      </div>
    </header>
  );
}
