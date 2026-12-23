function CollageCell({ url, index, spanFull = false }) {
  return (
    <div className={`relative h-full min-h-0 w-full overflow-hidden bg-blush ${spanFull ? 'col-span-2' : ''}`}>
      <img
        src={url}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg opacity-70"
        draggable="false"
      />
      <img
        src={url}
        alt={`Memory ${index + 1} of us together`}
        className="relative z-10 h-full w-full object-contain"
        draggable="false"
      />
    </div>
  );
}

export default function MemoryCollage({ src, alt, images = [] }) {
  if (images.length > 0) {
    const visible = images.slice(0, 4);
    const hasOddCount = visible.length % 2 === 1;

    return (
      <div className="mx-auto grid aspect-square w-full max-w-xl auto-rows-fr grid-cols-2 overflow-hidden rounded-[2rem]">
        {visible.map((url, index) => (
          <CollageCell
            key={url}
            url={url}
            index={index}
            spanFull={hasOddCount && index === visible.length - 1}
          />
        ))}
      </div>
    );
  }

  return <img src={src} alt={alt} className="h-full w-full object-cover" draggable="false" />;
}
