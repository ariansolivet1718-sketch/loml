export default function MemoryCollage({ src, alt, images = [] }) {
  if (images.length > 0) {
    return (
      <div className="w-full bg-blush/30">
        <div className="columns-2">
          {images.map((url, index) => (
            <img
              key={url}
              src={url}
              alt={`Memory ${index + 1} of us together`}
              className="block w-full break-inside-avoid"
              draggable="false"
            />
          ))}
        </div>
      </div>
    );
  }

  return <img src={src} alt={alt} className="h-full w-full object-cover" draggable="false" />;
}
