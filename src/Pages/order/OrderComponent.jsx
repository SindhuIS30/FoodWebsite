import React, { useState, useContext } from "react";
import { CartContext } from "../../CartContext";
import DeliveryInfo from "../../Components/DelivaryInfo";
import "./OrderPage.css";


function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const OrderPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const [paymentStatus, setPaymentStatus] = useState("");
 

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const [formData, setFormData] = useState({
  name: "",
  phone: "",
  address: "",
  pincode: "",
});


  
  const isDeliveryValid = () => {
    const { name, phone, address, pincode } = formData;
    return name && phone && address && pincode;
  };

  // Razorpay payment
  const handlePayment = async () => {
    if (cartItems.length === 0) return alert("Cart is empty!");
    if (!isDeliveryValid()) return alert("Please fill delivery details!");

    const ok = await loadRazorpayScript();
    if (!ok) return alert("Razorpay SDK failed to load.");

    const options = {
      key: "rzp_test_YOUR_TEST_KEY",
      amount: totalPrice * 100,
      currency: "INR",
      name: "Tastika",
      description: "Order Payment",
      prefill: {
        name: formData.name || "Guest",
        email: formData.email || "",
        contact: formData.phone || "",
      },
      theme: { color: "#F37254" },
      handler: function (response) {
        setPaymentStatus(`Payment Successful! ₹${totalPrice} credited 🎉`);
        clearCart();
      },
      modal: {
        ondismiss: function () {
          setPaymentStatus("Payment popup closed. Try again!");
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="order-page">
      <h1>Checkout</h1>
      <div className="order-container">
        {/* ---------- Left Side: Cart + Delivery Info ---------- */}
        <div className="left-section">
          <div className="cart-section">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
              <p>No items in your cart.</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.idMeal} className="cart-item">
                  <img src={item.strMealThumb} alt={item.strMeal} />
                  <div className="cart-details">
                    <h4>{item.strMeal}</h4>
                    <p>Price: ₹{item.price}</p>
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.idMeal, Number(e.target.value))}
                    />
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.idMeal)}>
                    Remove
                  </button>
                </div>
              ))
            )}
            {cartItems.length > 0 && (
              <button className="clear-btn" onClick={clearCart}>
                Clear Cart
              </button>
            )}
          </div>

          <DeliveryInfo formData={formData} setFormData={setFormData} />

        </div>

     
        <div className="right-section">
          <h2>Order Summary</h2>
          {cartItems.length === 0 ? (
            <p>Add items to see order summary.</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.idMeal} className="summary-item">
                  <span>{item.strMeal} x {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <hr />
              <div className="summary-total">
                <strong>Total:</strong>
                <strong>₹{totalPrice}</strong>
              </div>
              <button className="pay-btn" onClick={handlePayment}>
                Pay & Order
              </button>
              {paymentStatus && <p className="payment-status">{paymentStatus}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
