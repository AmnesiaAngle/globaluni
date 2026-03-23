export default function FixedHeroBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden>
      <img
        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
        alt=""
        className="w-full h-full object-cover"
        loading="eager"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/40" />
    </div>
  );
}
