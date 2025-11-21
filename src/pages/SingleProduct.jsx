import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="mt-6 p-4 border rounded-xl shadow max-w-lg mx-auto">
      <img src={product.image} alt={product.title} className="h-52 mx-auto" />
      <h1 className="text-xl font-bold mt-4">{product.title}</h1>
      <p className="mt-2 text-gray-700">{product.description}</p>

      <div className="flex gap-4 mt-4">
        <button className="bg-yellow-400 p-2 rounded-lg">Update</button>
        <button
          onClick={() => navigate("/shop")}
          className="bg-red-500 text-white p-2 rounded-lg"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
