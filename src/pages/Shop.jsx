import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = async () => {
    try {
      const res = await fetch("https://api.jikan.moe/v4/anime");
      const data = await res.json();

      setProducts(data.data);
    } catch (error) {
      console.log("API ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return (
      <h1 className="text-center text-2xl mt-10 text-blue-600">
        Loading products...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Anime List
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
        {products.map((item) => (
          <Link
            to={`/product/${item.mal_id}`}
            key={item.mal_id}
            className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border group"
          >
            <div className="w-full h-48 flex items-center justify-center overflow-hidden">
              <img
                src={item.images.jpg.image_url}
                alt={item.title}
                className="h-full object-contain group-hover:scale-110 transition-all duration-300"
              />
            </div>

            <h2 className="font-semibold text-gray-800 mt-4 line-clamp-2 group-hover:text-blue-600 transition">
              {item.title}
            </h2>

            <p className="mt-2 text-lg font-bold text-green-600">
              ₹ {Math.round(Math.random() * 5000) + 500}
            </p>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-3 hover:bg-blue-700 transition shadow-sm hover:shadow-md">
              View Details
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}
