import React, { useState } from "react";
import ProductList from "./ProductList";
import "./App.css";

function App() {
  const [showProductList, setShowProductList] = useState(false);

  return (
    <div className="landing-page">
      {!showProductList ? (
        <div>
          <h1>Welcome to Paradise Nursery</h1>
          <p>Bringing Nature Closer to You 🌿</p>
          <button onClick={() => setShowProductList(true)}>
            Get Started
          </button>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;
