import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./redux/CartSlice";

const plantsArray = [
  {
    category: "Indoor Plants",
    plants: [
      { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/150" },
      { id: 2, name: "Snake Plant", price: 15, image: "https://via.placeholder.com/150" }
    ]
  },
  {
    category: "Outdoor Plants",
    plants: [
      { id: 3, name: "Rose", price: 20, image: "https://via.placeholder.com/150" },
      { id: 4, name: "Tulip", price: 12, image: "https://via.placeholder.com/150" }
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div>
      {/* NAVBAR */}
      <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>
        <h2>Paradise Nursery</h2>
        <h3>Cart 🛒 ({totalCartQuantity})</h3>
      </nav>

      <h1>Our Plants</h1>

      {plantsArray.map((category) => (
        <div key={category.category}>
          <h2>{category.category}</h2>

          <div style={{ display: "flex", gap: "20px" }}>
            {category.plants.map((plant) => (
              <div
                key={plant.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  width: "200px"
                }}
              >
                <img
                  src={plant.image}
                  alt={plant.name}
                  style={{ width: "100%" }}
                />
                <h3>{plant.name}</h3>
                <p>${plant.price}</p>

                <button onClick={() => dispatch(addItem(plant))}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
