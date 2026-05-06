import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { closeModal } from "../features/modal/modalSlice";

const Modal = () => {
  const { cart, total } = useSelector((store) => store.cart);
  const { isModalOpen } = useSelector((store) => store.modal);
  const dispatch = useDispatch();

  return (
    <>
      {isModalOpen && (
        <section className="modal-overlay">
          <div className="modal-order">
            <img
              src="assets/images/icon-order-confirmed.svg"
              alt="Order Confirmed"
            />
            <h2>Order Confirmed</h2>
            <p>We hope you enjoy your food!</p>
            <ul className="cart-list">
              {cart.map((product, index) => {
                return (
                  <li key={index}>
                    <div className="cart-list-order">
                      <img src={product.image.thumbnail} alt={product.name} />
                      <div className="cart-list-product">
                        <h4>{product.name}</h4>
                        <div className="cart-list-product-price">
                          <span>{product.qty}x</span>
                          <span>@ ${(product.price).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    <span>${(product.price * product.qty).toFixed(2)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="cart-total">
              <p>Order Total</p>
              <p>${total.toFixed(2)}</p>
            </div>
            <button className="cart-confirm-order-btn" onClick={() => dispatch(closeModal())}>Start New Order</button>
          </div>
        </section>
      )}
    </>
  );
};

export default Modal;
