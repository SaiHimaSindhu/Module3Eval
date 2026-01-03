import { useEffect, useRef, useState } from "react";

const Navbar = ({ setSearch, setType, setParking }) => {
  const searchRef = useRef();
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  const handleSearch = (e) => {
    setSearchValue(e.target.value);
    setSearch(e.target.value);
  };

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <input
        ref={searchRef}
        placeholder="Search by name or address"
        value={searchValue}
        onChange={handleSearch}
      />

      <select onChange={(e) => setType(e.target.value)}>
        <option value="">All Types</option>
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

      <select onChange={(e) => setParking(e.target.value)}>
        <option value="">All Parking</option>
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>
    </div>
  );
};

export default Navbar;
