// AdminDashboard.jsx
import { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import AddRestaurantForm from "../components/AddRestaurantForm";
import RestaurantCard from "../components/RestaurantCard";

export default function AdminDashboard() {
  const { restaurants } = useContext(RestaurantContext);

  return (
    <div className="layout">
      <AddRestaurantForm />
      <div className="grid">
        {restaurants.map(r => (
          <RestaurantCard key={r.restaurantID} data={r} isAdmin />
        ))}
      </div>
    </div>
  );
}
