import React, { useContext } from "react";
import { WishlistContext } from "../WishlistContext";
import { CartContext } from "../CartContext";
import "./Wishlist.css";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="wishlist-container">
      <h2>Your Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <p className="empty-message">No items in wishlist.</p>
      ) : (
        <div className="wishlist-items">
          {wishlistItems.map((item) => (
            <div key={item.idMeal} className="wishlist-card">
              <img src={item.strMealThumb} alt={item.strMeal} className="wishlist-img" />
              <div className="wishlist-details">
                <h4>{item.strMeal}</h4>
                <p className="wishlist-price">₹{item.price}</p>
                <div className="wishlist-buttons">
                  <button className="move-btn" onClick={() => moveToCart(item, addToCart)}>
                    Move to Cart
                  </button>
                  <button className="remove-btn" onClick={() => removeFromWishlist(item.idMeal)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
