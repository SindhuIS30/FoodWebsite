import React, { useState, useEffect, useContext } from "react";
import "./Home.css";
import { CartContext }  from "../../CartContext";
import { WishlistContext } from "../../WishlistContext"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";


const Home = () => {
  const quotes = [
    "Good food is good mood 😋",
    "Life is short, eat dessert first 🍰",
    "Cooking is love made visible ❤️",
    "Eat well, feel well 🌿",
    "Food is the ingredient that binds us together 🍲",
  ];
  const cuisines = ["Indian", "Chinese", "Italian", "Japanese", "Mexican"];

  const [food, setFood] = useState([]);
  const [selectedCuisine, setSelectedCuisine] = useState("");
  const [search, setSearch] = useState("");
  const initialIndex = parseInt(localStorage.getItem("quoteIndex")) || 0;
  const [currentQuote, setCurrentQuote] = useState(0);
   
  const { addToCart } = useContext(CartContext);
    const { wishlistItems, addToWishlist, removeFromWishlist} = useContext(WishlistContext); 

  useEffect(() => {
    let url = "";
    if (search) {
      url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`;
    } else if (selectedCuisine) {
      // Filter by area/cuisine
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${selectedCuisine}`;
    } else {
      // Get all meals
      url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const meals = data.meals || [];
        const mealsWithExtras = meals.map((item) => ({
          ...item,
          price: Math.floor(Math.random() * 500) + 50, // random ₹50-₹350
          rating: (Math.random() * 2 + 3).toFixed(1), // random 3.0-5.0
        }));
        setFood(mealsWithExtras);
      })
      .catch((err) => console.log(err));
  }, [selectedCuisine, search]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => {
        const next = (prev + 1) % quotes.length;
        localStorage.setItem("quoteIndex", next); // save next index
        return next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">
      <main className="main">
        <div className="main-right">
          <h1>Enjoy Our</h1>
          <h1>Delicious Meal</h1>
          <div className="quote">"{quotes[currentQuote]}"</div>
          <p>
            "Welcome to Food Explorer – your delicious journey starts here!
            Discover mouth-watering recipes, tasty dishes from around the world,
            and cooking tips that turn every meal into a feast."
          </p>
          <button>Explore Foods</button>
        </div>
        <div className="main-left">
          <img
            src="https://cdn.pixabay.com/photo/2023/08/12/02/56/tacos-8184634_1280.png"
            alt=""
            width="400px"
            height="300px"
          />
        </div>
      </main>
      <div></div>
      <div className="category-section">
        <h2 className="foodHeading">Our Popular Foods</h2>

        <h4>Hey What's on you mind?</h4>
        <div className="cuisine-buttons">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine}
              className={selectedCuisine === cuisine ? "active" : ""}
              onClick={() => setSelectedCuisine(cuisine)}
            >
              {cuisine}
            </button>
          ))}
          <button onClick={() => setSelectedCuisine("")}>All</button>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search what your soul craves..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setSearch(search)}>Search</button>
        </div>
      </div>
      <hr></hr>
      <div className="foodContainer">
        {food.length === 0 ? (
          <p>No meals available for this cuisine.</p>
        ) : (
          food.map((food) => {
             const isInWishlist = wishlistItems.find(i => i.idMeal === food.idMeal);
            return (
            <div key={food.idMeal} className="foodCard">
             <div className="foodImageContainer" >
               <img src={food.strMealThumb} />
              <button 
        onClick={() => {
          if(isInWishlist){
            removeFromWishlist(food.idMeal);
          } else {
            addToWishlist(food);
          }
        }}
        className="wishlist-btn"
      >
        <FontAwesomeIcon icon={isInWishlist ? solidHeart : regularHeart} color={isInWishlist ? "red" : "black"} />
      </button>
              </div>
             
              <h4>{food.strMeal}</h4>
              <p>{food.strArea}</p>
              <p>₹{food.price}</p>
              <p>Rating: {food.rating} ★</p>
              <button onClick={ () => {addToCart(food); alert(`${food.strMeal} added to cart!`);}}>Order Now</button>
              {/* <button onClick={() => addToWishlist(food)}>❤️</button> */}
              
            </div>
          )})
        )}
      </div>
    </div>
  );
};

export default Home;
