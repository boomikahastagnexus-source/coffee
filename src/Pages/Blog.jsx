import React from "react";

export default function Blog() {
  // Example data for 6 blog cards
  const blogPosts = [
    {
      title: "5 Tips for the Perfect Coffee",
      img: "https://images.unsplash.com/photo-1533776992670-a72f4c28235e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29mZmVlJTIwY3VwfGVufDB8fDB8fHww",
      desc: "Discover how to brew coffee like a barista at home, from grinding beans to perfect froth.",
    },
    {
      title: "Latte Art for Beginners",
      img: "https://images.unsplash.com/photo-1511723991310-0e859b96b2e2?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29mZmVlJTIwYnJlYWt8ZW58MHx8MHx8fDA%3D",
      desc: "Learn simple latte art designs to impress your friends and elevate your coffee experience.",
    },
    {
      title: "Choosing the Right Coffee Beans",
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdyZWVuJTIwY29mZmVlfGVufDB8fDB8fHww",
      desc: "Explore the best beans for your taste, whether you love bold, nutty, or fruity flavors.",
    },
    {
      title: "The History of Coffee",
      img: "https://images.unsplash.com/photo-1506372023823-741c83b836fe?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvZmZlfGVufDB8fDB8fHww",
      desc: "Dive into the fascinating journey of coffee from its origins to modern-day favorites.",
    },
    {
      title: "Coffee and Health Benefits",
      img: "https://images.unsplash.com/photo-1578687596223-2ede660f0836?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGVjYWYlMjBjb2ZmZWV8ZW58MHx8MHx8fDA%3D",
      desc: "Learn how coffee can boost your mood, focus, and overall health when consumed wisely.",
    },
    {
      title: "Brewing Methods Explained",
      img: "https://images.unsplash.com/photo-1630040995437-80b01c5dd52d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmV8ZW58MHx8MHx8fDA%3D",
      desc: "From French press to espresso machines, explore the different ways to brew the perfect cup.",
    },
  ];

  return (
    <section className="px-6 py-20" style={{ backgroundColor: "#f5e6d3" }}>
      <h2 className="text-3xl font-bold mb-12 text-center">Our Blog</h2>
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
          >
            <img
              src={post.img}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="text-gray-600 text-sm flex-1">{post.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
