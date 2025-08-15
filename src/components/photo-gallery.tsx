const stickers = ['👣', '🦚', '🧿', '💙', '📿', '𓃖', '🪈', '🐚'];

export function PhotoGallery() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
      {stickers.map((sticker, index) => (
        <div
          key={index}
          className="aspect-square flex items-center justify-center bg-card rounded-2xl shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
        >
          <span className="text-5xl sm:text-6xl md:text-8xl" role="img" aria-label="decorative sticker">
            {sticker}
          </span>
        </div>
      ))}
    </div>
  );
}
