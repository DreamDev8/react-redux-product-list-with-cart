import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  addItem,
  incrementQty,
  decrementQty,
} from "../features/products/productsSlice";
import { removeItem } from "../features/cart/cartSlice";

const Products = () => {
  const { products } = useSelector((store) => store.products);
  const { cart } = useSelector((store) => store.cart);
  const dispatch = useDispatch();

  return (
    <section className="section-products-container">
      <h1>Desserts</h1>
      <div className="products-container">
        {products.map((product, index) => {
          return (
            <article className="product" key={index}>
              <img src={product.image.desktop} alt={product.name} style={{border: product.isProductSelected && product.qty >= 1 ? "2px solid #c73a0f" : "none"}} />
              {cart.find((cartItem) => cartItem.id === product.id) ? (
                <div className="product-cta item-in-cart">
                  <button
                    className="item-in-cart-btn-background"
                    onClick={() => {
                      if (product.qty === 1) {
                        dispatch(removeItem(product.id));
                        return;
                      }
                      dispatch(decrementQty(product.id));
                    }}
                  >
                    <img
                      className="item-in-cart-decrement-btn"
                      src="assets/images/icon-decrement-quantity.svg"
                      alt="Decrement Quantity"
                    />
                  </button>
                  <span>{product.qty}</span>
                  <button
                    className="item-in-cart-btn-background item-in-cart-btn-background-increment"
                    onClick={() => {
                      dispatch(incrementQty(product.id));
                    }}
                  >
                    <img
                      className="item-in-cart-increment-btn"
                      src="assets/images/icon-increment-quantity.svg"
                      alt="Increment Quantity"
                    />
                  </button>
                </div>
              ) : (
                <button
                  className="product-cta add-to-cart"
                  onClick={() => dispatch(addItem(product))}
                >
                  <img
                    src="assets/images/icon-add-to-cart.svg"
                    alt="Add to cart"
                  />
                  Add to Cart
                </button>
              )}

              <div>
                <h3>{product.category}</h3>
                <h2>{product.name}</h2>
                <p>${product.price.toFixed(2)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Products;
