import React from "react";
import ReactDOM from "react-dom/client";

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://www.logodesign.net/logo-new/burger-with-fries-on-side-7182ld.png?nwm=1&nws=1&industry=fast-food&txt_keyword=All"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const RestaurantCard = (props) => {
  const { resData } = props;

  const { restaurantName, cuisines, rating, deliveryTime, price } = resData;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src="https://media.istockphoto.com/id/179085494/photo/indian-biryani.jpg?s=612x612&w=0&k=20&c=VJAUfiuavFYB7PXwisvUhLqWFJ20-9m087-czUJp9Fs="
        alt="food-image"
      />
      <h3>{restaurantName}</h3>
      <h4>{cuisines}</h4>
      <h4>{rating} Stars</h4>
      <h4>{deliveryTime}</h4>
      <h4>{price}</h4>
    </div>
  );
};

const resList = [
  {
    id: '1',
    restaurantName: "KFC",
    isAdvertisement: true,
    rating: 3,
    cuisines: "Burger",
    deliveryTime: "40-45 MINS",
    price: "₹300 FOR TWO",
    distance: "8.3 km away",
    offer: "10% OFF • UPTO ₹40 •",
    restaurantUrl: "Link",
  },
  {
    id: '2',
    restaurantName: "Virinda Pav Bhaji",
    isAdvertisement: true,
    rating: 3,
    cuisines: "Fast Food",
    deliveryTime: "30-45 MINS",
    price: "₹200 FOR TWO",
    distance: "7.3 km away",
    offer: "10% OFF • UPTO ₹40 •",
    restaurantUrl: "Link",
  },
  {
    id: '3',
    restaurantName: "Dominos",
    isAdvertisement: true,
    rating: 3,
    cuisines: "Pizza",
    deliveryTime: "40-45 MINS",
    price: "₹400 FOR TWO",
    distance: "4.0 km away",
    offer: "10% OFF • UPTO ₹40 •",
    restaurantUrl: "Link",
  },
];

const Body = () => {
  console.log(resList);
  return (
    <div className="body">
      <div className="search">
        <input placeholder="Search Restaurant" />
        <button type="submit">Search</button>
      </div>
      <div className="res-container">
        {/* Restaurant Card */}
        {
          resList.map((rest) => (
            <RestaurantCard key={rest.id} resData={rest} />
          ))
        }
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
