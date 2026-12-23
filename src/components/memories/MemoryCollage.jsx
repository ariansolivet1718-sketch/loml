const collageModules = import.meta.glob('../../assets/images/collage/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const collageImages = Object.entries(collageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, url]) => url);

export default function MemoryCollage({ src, alt }) {
  if (collageImages.length > 0) {
    return (
      <div className="grid h-full w-full grid-cols-2 gap-1 bg-blush/30 p-1">
        {collageImages.map((url, index) => (
          <img
            key={url}
            src={url}
            alt={`Memory ${index + 1} of us together`}
            className="h-full w-full rounded-lg object-cover"
            draggable="false"
          />
        ))}
      </div>
    );
  }

  return <img src={src} alt={alt} className="h-full w-full object-cover" draggable="false" />;
}
