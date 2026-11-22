import dayjs from "dayjs";
import buyAgainIcon from '../../assets/images/icons/buy-again.png';
import axios from "axios";
import { Fragment } from "react";
import { Link } from "react-router";

export function OrderDetailsGrid({ order, loadCart }) {
const addToCart = async (productId) => {
  await axios.post('/api/cart-items', {
    productId: productId,
    quantity: 1
  });
  loadCart();
}

 //window.axios = axios; // for exercise 8c

  return(
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        return (
          <Fragment key={orderProduct.product.id}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">
                {orderProduct.product.name}
              </div>
              <div className="product-delivery-date">
                Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>
              <button className="buy-again-button button-primary"
              onClick={() => addToCart(orderProduct.product.id)}>
                <img className="buy-again-icon" src={buyAgainIcon} />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to={`/tracking/${order.id}/${orderProduct.product.id}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}