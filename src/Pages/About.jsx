export default function About() {
  return (
    <section className="bg-[#f5e6d3] min-h-screen py-20 px-6">
      
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3b2f2f]">
          About <span className="text-amber-600">CupCafe</span>
        </h1>
        <p className="mt-4 text-gray-700 text-lg">
          Brewing happiness, one cup at a time 
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2 items-center">
        
        {/* Image */}
        <div className="relative flex justify-center md:justify-start">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80"
            alt="Coffee Shop"
            className="rounded-3xl max-w-sm w-full md:max-w-none"
          />
          <div className="absolute inset-0 rounded-3xl"></div>
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-semibold text-[#3b2f2f] mb-4">
            Our Story
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            At <span className="font-semibold">CupCafe</span>, we believe coffee
            is more than just a drink — it’s an experience. From carefully
            sourced beans to perfectly roasted blends, every cup tells a story
            of passion and craftsmanship.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Our cozy space is designed for conversations, creativity, and
            comfort. Whether you’re starting your day or taking a peaceful
            break, CupCafe is your perfect coffee companion.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-amber-600">100%</h3>
              <p className="text-sm text-gray-600">Premium Beans</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-amber-600">50+</h3>
              <p className="text-sm text-gray-600">Coffee Varieties</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-amber-600">10k+</h3>
              <p className="text-sm text-gray-600">Happy Customers</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-amber-600">5★</h3>
              <p className="text-sm text-gray-600">Customer Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quote */}
      <div className="mt-20 text-center">
        <p className="text-xl italic text-[#3b2f2f]">
          “Great coffee doesn’t just wake you up — it warms your soul.”
        </p>
      </div>
    </section>
  );
}
