import axios from 'axios';
import { useState, useEffect } from 'react';
import { PaymentSummary } from './PaymentSummary';
import { CheckoutHeader } from './CheckoutHeader';
import './CheckoutPage.css';
import './CheckoutHeader.css';
import { OrderSummary } from './OrderSummary';

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchCheckoutData = async () => {
      const response = await axios.get(
        '/api/delivery-options?expand=estimatedDeliveryTime')
          setDeliveryOptions(response.data);
    };
    
    fetchCheckoutData();
  }, []);

  useEffect(() => {
    const fetchPaymentSummary = async () => {
      const response = await axios.get('/api/payment-summary')
        setPaymentSummary(response.data);
    };

    fetchPaymentSummary();
  }, [cart]);

  return (
    <>
      <link rel="icon" href="cart-favicon.png" />
      <title>Checkout</title>

      <CheckoutHeader cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">

          {/* ORDER SUMMARY START */}
          <OrderSummary cart={cart} 
          deliveryOptions={deliveryOptions} 
          loadCart={loadCart}/>
          {/* ORDER SUMMARY END */}

          {/* PAYMENT SUMMARY START */}
          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>

          {/* PAYMENT SUMMARY END */}

        </div>
      </div>
    </>
  );
}