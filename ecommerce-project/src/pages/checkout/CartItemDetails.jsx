import { Fragment, useState } from "react";
import { formatMoney } from "../../utils/money";
import axios from "axios";

export function CartItemDetails({cartItem, deleteCartItem, loadCart}) {
 const [isUpdating, setIsUpdating] = useState(false);
 const [quantity, setQuantity] = useState(cartItem.quantity);

 const handleUpdateClick = async () => {
  if(isUpdating) {
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity: Number(quantity)
    });

    await loadCart();
    setIsUpdating(false);
  } else{
    setIsUpdating(true);
  }
 };

 const handleQuantityChange = (event) =>{
  setQuantity(event.target.value);
 };

 const handleKeyDown = (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    handleUpdateClick();
  } else if (event.key === 'Escape') {
    event.preventDefault();
    setQuantity(cartItem.quantity);
    setIsUpdating(false);
  }
 };

  return(
    <Fragment>
      <img
                className="product-image"
                src={cartItem.product.image}
                alt={cartItem.product.name}
              />

              <div className="cart-item-details">
                <div className="product-name">
                  {cartItem.product.name}
                </div>
                <div className="product-price">
                  {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                  <span>
                    Quantity: {isUpdating && (
                    <input type="text" className="input-box" style={{width: 50 + "px"}}
                    value={quantity}
                    onChange={handleQuantityChange}
                    onKeyDown={handleKeyDown}
                    />
                    )}
                    
                    {!isUpdating && (
                    <span className="quantity-label">{cartItem.quantity}</span>
                    )}

                  </span>
                  <span className="update-quantity-link link-primary"
                  onClick={handleUpdateClick}>
                    Update
                  </span>
                  <span className="delete-quantity-link link-primary"
                  onClick={deleteCartItem}>
                    Delete
                  </span>
                </div>
              </div>
    </Fragment>
  );
}