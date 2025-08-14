import Image from 'next/image';

const images = [
  { src: 'https://placehold.co/600x400.png', alt: 'Radha Krishna painting', hint: 'radha krishna' },
  { src: 'https://placehold.co/400x600.png', alt: 'A beautiful smiling girl', hint: 'beautiful girl' },
  { src: 'https://placehold.co/600x400.png', alt: 'Colorful abstract art', hint: 'colorful abstract' },
  { src: 'https://placehold.co/400x600.png', alt: 'Radha Krishna divine love', hint: 'radha krishna love' },
  { src: 'https://placehold.co/600x400.png', alt: 'A girl with flowers', hint: 'girl flowers' },
  { src: 'https://placehold.co/600x400.png', alt: 'Divine statue of Radha Krishna', hint: 'radha krishna statue' },
];

export function PhotoGallery() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div key={index} className="overflow-hidden rounded-lg shadow-lg group">
          <Image
            src={image.src}
            alt={image.alt}
            width={600}
            height={600}
            data-ai-hint={image.hint}
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>
      ))}
    </div>
  );
}
