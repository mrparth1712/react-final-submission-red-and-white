import { useNavigate } from "react-router-dom";

export default function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    navigate("/shop");
  };

  return (
    <div className="min-h-screen flex items-center justify-center from-blue-100 via-white to-blue-200">
      <form
        onSubmit={handleLogin}
        className="w-80 bg-white p-6 rounded-2xl shadow-xl border border-gray-200 flex flex-col gap-4 transition-all"
      >
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-2">
          Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          required
        />

        <button className="bg-blue-600 text-white p-2 rounded-lg mt-2 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300">
          Login
        </button>
      </form>
    </div>
  );
}
