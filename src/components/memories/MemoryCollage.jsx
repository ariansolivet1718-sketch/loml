export default function MemoryCollage({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      draggable="false"
    />
  );
}
