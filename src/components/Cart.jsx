import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { incrementQty } from "../features/products/productsSlice";
import { removeItem, caltulateTotal, caltulateTotalQty } from "../features/cart/cartSlice";
import { openModal } from "../features/modal/modalSlice";
import { useEffect } from "react";

const Cart = () => {
  const { cart, total, totalQty } = useSelector((store) => store.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(caltulateTotal());
    dispatch(caltulateTotalQty());
  }, [cart]);

  return (
    <section className="section-cart-container">
      <h2>Your Cart ({totalQty})</h2>
      {cart.length === 0 ? (
        <div className="cart-empty">
          <img src="assets/images/illustration-empty-cart.svg" alt="" />
          <p>Your added items will appear here</p>
        </div>
      ) : (
        <div>
          <ul className="cart-list">
            {cart.map((product, index) => {
              return (
                <li key={index}>
                  <div className="cart-list-product">
                    <h4>{product.name}</h4>
                    <div className="cart-list-product-price">
                      <span>{product.qty}x</span>
                      <span>@ ${product.price.toFixed(2)}</span>
                      <span>${(product.price * product.qty).toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="cart-list-product-remove">
                    <button
                      className="cart-list-product-remove-btn"
                      onClick={() => dispatch(removeItem(product.id))}
                    ></button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="cart-total">
            <p>Order Total</p>
            <p>${total.toFixed(2)}</p>
          </div>
          <div className="cart-delivery">
            <img
              src="assets/images/icon-carbon-neutral.svg"
              alt="Carbon Neutral Delivery"
            />
            <p>
              This is a <strong>carbon-neutral</strong> delivery
            </p>
          </div>
          <button
            className="cart-confirm-order-btn"
            onClick={() => dispatch(openModal())}
          >
            Confirm Order
          </button>
        </div>
      )}
    </section>
  );
};

export default Cart;
