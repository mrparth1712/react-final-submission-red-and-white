export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center from-blue-100 via-white to-blue-200 px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 drop-shadow-sm animate-fadeIn">
          Welcome to Our Store 🛒
        </h1>

        <p className="text-gray-600 mt-4 text-lg md:text-xl">
          Explore premium products at the best prices. No login required to
          browse — login only when you're ready to shop!
        </p>

        <div className="mt-8">
          <a
            href="/shop"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300"
          >
            Start Shopping
          </a>
        </div>
      </div>
    </div>
  );
}
