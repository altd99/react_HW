import React from "react";
import "./header.css";

const Header = () => {


  return (


    <header className="header">


      <img className="header__logo" src="https://preview.redd.it/cvdh6mmaxwz51.jpg?width=2835&format=pjpg&auto=webp&s=407c7cf12cdecc6a4d401206c3354ce3b9e69f92" />


      <div className="header__links">

        <a href="" className="header__link">Home</a>
        <a href="" className="header__link">About</a>
        <a href="" className="header__link">Services</a>
        
      </div>

      <button className="header__btn">Sign In</button>
    </header>



  );
};

export default Header;