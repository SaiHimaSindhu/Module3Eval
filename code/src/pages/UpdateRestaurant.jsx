import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { RestaurantContext } from "../context/RestaurantContext";

const UpdateRestaurant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { restaurants, saveData } = useContext(RestaurantContext);

  const [form, setForm] = useState(null);

  useEffect(() => {
    const restaurant = restaurants.find(
      (r) => r.restaurantID === Number(id)
    );
    if (restaurant) setForm(restaurant);
  }, [id, restaurants]);

  const handleUpdate = () => {
    if (!form.name || !form.address) {
      alert("Form cannot be empty");
      return;
    }

    const updatedData = restaurants.map((r) =>
      r.restaurantID === Number(id) ? form : r
    );

    saveData(updatedData);
    alert("Restaurant updated");
    navigate("/admin/dashboard");
  };

  if (!form) return <h3>Loading...</h3>;

  return (
    <div className="center">
      <h2>Update Restaurant</h2>

      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Name"
      />

      <input
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        placeholder="Address"
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        {[
          "Rajasthani",
          "Gujarati",
          "Mughlai",
          "Jain",
          "Thai",
          "North Indian",
          "South Indian",
        ].map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <select
        value={form.parkingLot}
        onChange={(e) =>
          setForm({ ...form, parkingLot: e.target.value === "true" })
        }
      >
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default UpdateRestaurant;
