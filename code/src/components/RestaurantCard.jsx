import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { RestaurantContext } from "../context/RestaurantContext";

const RestaurantCard = ({ data, isAdmin }) => {
  const { restaurants, saveData } = useContext(RestaurantContext);
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete?")) {
      saveData(restaurants.filter(r => r.restaurantID !== data.restaurantID));
      alert("Deleted");
    }
  };

  return (
    <div className="card">
      <img src={data.image} alt="" />
      <h4>{data.name}</h4>
      <p>{data.address}</p>
      <p>{data.type}</p>
      <p>{data.parkingLot ? "Parking Available" : "No Parking"}</p>

      {isAdmin && (
        <>
          <button onClick={() =>
            navigate(`/admin/restaurants/update/${data.restaurantID}`)
          }>Update</button>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
};

export default RestaurantCard;
