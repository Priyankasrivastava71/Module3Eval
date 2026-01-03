import { useEffect, useRef, useState } from "react";

const Navbar = ({ onFilter }) => {
  const searchRef = useRef();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [parking, setParking] = useState("");

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  useEffect(() => {
    onFilter({ search, type, parking });
  }, [search, type, parking]);

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        ref={searchRef}
        placeholder="Search name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setType(e.target.value)}>
        <option value="">All Types</option>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>

      <select onChange={(e) => setParking(e.target.value)}>
        <option value="">All Parking</option>
        <option value="true">Parking</option>
        <option value="false">No Parking</option>
      </select>
    </div>
  );
};

export default Navbar;