import { createContext, useEffect, useState } from "react";

export const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("evalData")) || [];
    setRestaurants(data);
  }, []);

  const saveData = (data) => {
    localStorage.setItem("evalData", JSON.stringify(data));
    setRestaurants(data);
  };

  return (
    <RestaurantContext.Provider value={{ restaurants, saveData }}>
      {children}
    </RestaurantContext.Provider>
  );
};
