import { useEffect, useState } from "react";
import api from "../service/api";
import SweetCard from "../components/SweetCard";
import LogoutButton from "../components/LogoutButton";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
      return;
    }

    api.get("/sweets")
      .then(res => setSweets(res.data))
      .catch(() => window.location.href = "/");
  }, []);

  const handlePurchase = async (id) => {
    await api.post(`/sweets/${id}/purchase`);
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const filtered = sweets.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Sweet Shop Dashboard</h2>
      <LogoutButton />

      <input
        placeholder="Search sweets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map(sweet => (
        <SweetCard
          key={sweet.id}
          sweet={sweet}
          onPurchase={handlePurchase}
        />
      ))}
    </div>
  );
}
