import { useContext, useState } from "react";
import { RestaurantContext } from "../context/RestaurantContext";

const AddRestaurantForm = () => {
  const { restaurants, saveData } = useContext(RestaurantContext);
  const [form, setForm] = useState({
    name: "",
    address: "",
    type: "Rajasthani",
    parkingLot: "true",
    image:
      "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/sample.jpg",
  });

  const handleAdd = () => {
    if (!form.name || !form.address) {
      alert("Empty form not allowed");
      return;
    }

    const newRestaurant = {
      restaurantID: Date.now(),
      ...form,
      parkingLot: form.parkingLot === "true",
    };

    saveData([...restaurants, newRestaurant]);
    alert("Restaurant added");
    setForm({ ...form, name: "", address: "" });
  };

  return (
    <div>
      <h3>Add Restaurant</h3>
      <input placeholder="Namehostarame" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Address" value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })} />

      <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
        {["Rajasthani","Gujarati","Mughlai","Jain","Thai","North Indian","South Indian"]
          .map(t => <option key={t}>{t}</option>)}
      </select>

      <select onChange={(e) => setForm({ ...form, parkingLot: e.target.value })}>
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>

      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddRestaurantForm;
