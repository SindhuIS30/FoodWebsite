import React from "react";
import "./About.css"; 
import Slider from "react-slick";

import image1 from "../../Images/image1.png";
import image2 from "../../Images/image2.png";
import image3 from "../../Images/image3.png";
import image4 from "../../Images/image4.png";

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";




const About = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <div className="about-container">
      <h1 className="about-title">Our Story</h1>

    <div className="Image-content">
        <div className="FoodContent">
            At Tastika, food isn’t just a meal—it’s an experience. What started as a small kitchen with a big dream has now grown into a community of food lovers who believe in the magic of flavors.

Our journey began with a simple idea: to bring joy to every bite. We carefully select the freshest ingredients, combine them with love, and craft dishes that not only satisfy hunger but create memories. From classic comfort foods to exciting culinary innovations, every plate tells a story.

We’re not just serving food—we’re serving happiness, one meal at a time. Every order, every dish, and every smile matters to us. Because at Tastika, it’s not just about eating—it’s about celebrating life, exploring new tastes, and sharing the joy of food with everyone.
             </div>
        <div className="FoodImages"> 
        <Slider {...settings}>
        <div><img src={image1} alt="1" /></div>
        <div><img src={image2} alt="2" /></div>
        <div><img src={image3} alt="3" /></div>
        <div><img src={image4} alt="4" /></div>
      </Slider>
    </div>

    </div>

      <p className="about-text">
        Welcome to <strong>Tastika</strong> — your happy place for
        delicious food, happy hungers, and food made with love!
      </p>


      

      
      <p className="about-footer">
        Thank you for being part of our food-loving family.  
        Let’s eat, explore, and enjoy the world of flavors together! 🍽️✨
      </p>
    </div>
  );
};

export default About;
