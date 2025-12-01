import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg";
import { products } from "../data/products.js";
import { UserContext } from "../context/UserContext";

const images = [img1, img2, img3, img4];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const { addToCart } = useContext(UserContext);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((prev) => (prev + 1) % images.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* CAROUSEL */}
      <div className="relative w-full h-[400px] overflow-hidden rounded-2xl shadow-lg bg-[#BAACBD] mt-6">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <section className="w-full py-10 bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900">
        <h1 className="text-3xl font-bold text-center mb-10 text-black">
          Our Products
        </h1>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl p-4 backdrop-blur-md bg-white/30 shadow-lg border border-white/20"
            >
              <img
                src={product.image}
                className="w-full h-48 object-cover rounded-xl"
              />

              <h2 className="mt-4 text-xl font-semibold text-gray-900">
                {product.name}
              </h2>

              <Link
                to={`/${product.category}`}
                className="text-gray-800 underline mt-1 inline-block"
              >
                {product.categoryLabel}
              </Link>

              <div className="mt-3">
                <span className="text-green-600 font-bold text-xl">
                  ${product.discount}
                </span>
                <span className="text-gray-800 line-through ml-3">
                  ${product.price}
                </span>
              </div>

              <button
                onClick={() => addToCart(product)}
                className="mt-4 w-full py-2 rounded-xl bg-green-900 text-white cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
