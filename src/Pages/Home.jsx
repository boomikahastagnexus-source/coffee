export default function Home() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80')",
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-6xl px-8 md:px-16">
          
          <p className="text-amber-400 uppercase tracking-widest mb-4">
            Freshly Roasted
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Experience the <br />
            <span className="text-amber-400">Perfect Coffee</span>
          </h1>

          <p className="mt-6 text-gray-300 max-w-xl">
            Discover rich aroma, premium beans, and handcrafted coffee
            made with love to energize your day.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-amber-500 hover:bg-amber-600
              text-black px-6 py-3 rounded-full font-semibold transition">
              Order Now
            </button>

            <button className="border border-white/40 text-white
              px-6 py-3 rounded-full hover:bg-white/10 transition">
              Explore Menu
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 w-full">
        <svg viewBox="0 0 1440 150" className="w-full">
          <path
            fill="#f5e6d3"
            d="M0,64L60,90.7C120,117,240,171,360,181.3C480,192,600,160,720,144C840,128,960,128,1080,122.7C1200,117,1320,107,1380,101.3L1440,96L1440,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
}
