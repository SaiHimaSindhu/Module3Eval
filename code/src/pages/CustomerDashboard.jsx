// CustomerDashboard.jsx
import { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import RestaurantCard from "../components/RestaurantCard";

export default function CustomerDashboard() {
  const { restaurants } = useContext(RestaurantContext);

  return (
    <div className="grid">
      {restaurants.map(r => (
        <RestaurantCard key={r.restaurantID} data={r} />
      ))}
    </div>
  );
}
