import { useState } from "react";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Modal from "./components/Modal";
import Footer from "./components/Footer";

function App() {

  return (
    <div>
      <main className="main-container">
        <Products />
        <Cart />
      </main>
      <Modal />
      <Footer />
    </div>
  );
}

export default App;
