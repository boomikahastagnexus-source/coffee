import { useState } from "react";

const coffeeData = [
  {
    id: 1,
    name: "Espresso",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Cappuccino",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Latte",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Mocha",
    image:
      "https://images.unsplash.com/photo-1521302080371-4c1bfe5f3b9a?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Selection() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  // Toggle favorite
  const toggleFavorite = (coffee) => {
    if (favorites.some((fav) => fav.id === coffee.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== coffee.id));
    } else {
      setFavorites([...favorites, coffee]);
    }
  };

  const filteredCoffee = coffeeData.filter((coffee) =>
    coffee.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="min-h-screen bg-[#f5e6d3] pt-32 px-6">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-[#3b2f2f]">
          Coffee Selection 
        </h1>
        <p className="text-gray-600 mt-2">
          Choose & save your favorite coffee
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="Search coffee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-5 py-3 rounded-full
            border border-gray-300 focus:outline-none
            focus:ring-2 focus:ring-amber-400"
        />
      </div>

      {/* Coffee Cards */}
      <div className="max-w-6xl mx-auto grid gap-8
        sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        
        {filteredCoffee.map((coffee) => {
          const isFavorite = favorites.some(
            (fav) => fav.id === coffee.id
          );

          return (
            <div
              key={coffee.id}
              className="bg-white rounded-3xl shadow-lg
                overflow-hidden hover:scale-105 transition relative"
            >
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(coffee)}
                className="absolute top-4 right-4 text-2xl"
              >
                {isFavorite ? "❤️" : "🤍"}
              </button>

              <img
                src={coffee.image}
                alt={coffee.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold text-[#3b2f2f]">
                  {coffee.name}
                </h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Favorites Section */}
      {favorites.length > 0 && (
        <div className="max-w-6xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-[#3b2f2f] mb-6">
            ❤️ Your Favorites
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {favorites.map((coffee) => (
              <div
                key={coffee.id}
                className="bg-white rounded-3xl shadow-md overflow-hidden"
              >
                <img
                  src={coffee.image}
                  alt={coffee.name}
                  className="h-40 w-full object-cover"
                />
                <div className="p-3 text-center">
                  <p className="font-semibold">{coffee.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
