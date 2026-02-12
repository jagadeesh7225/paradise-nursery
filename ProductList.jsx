import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";
import "./ProductList.css";

const products = [
  { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Snake Plant", price: 15, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Peace Lily", price: 20, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Spider Plant", price: 12, image: "https://via.placeholder.com/150" }
];

function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  return (
    <div className="product-container">
      <h2>Our Plants 🌿</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
