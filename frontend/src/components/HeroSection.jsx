export default function Hero({ title, breadcrumbs, bgImage }) {
  return (
    <section
      className="relative h-64 md:h-96 flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage || "/hero-placeholder.jpg"})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-white px-4">
        <p className="mb-2 text-sm md:text-base">
          {breadcrumbs.map((b, i) => (
            <span key={i}>
              {b.link ? (
                <a href={b.link} className="text-gray-300 hover:underline">
                  {b.name}
                </a>
              ) : (
                b.name
              )}
              {i < breadcrumbs.length - 1 && " / "}
            </span>
          ))}
        </p>
        <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
          {title}
        </h1>
      </div>
    </section>
  );
}
