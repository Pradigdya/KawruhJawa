import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";

const API_URL = "http://localhost:8000/api";

export function useMateriPage(kategori) {
  const { user } = useAuth();
  const [materiList, setMateriList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isGuruOrAdmin = user && (user.role === "guru" || user.role === "admin");

  useEffect(() => {
    fetchMateri();
  }, [kategori]);

  const fetchMateri = async () => {
    try {
      const response = await fetch(`${API_URL}/materi?kategori=${kategori}`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMateriList(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching materi:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleModalSuccess = () => {
    fetchMateri();
  };

  return {
    materiList,
    loading,
    isModalOpen,
    setIsModalOpen,
    isGuruOrAdmin,
    handleModalSuccess,
  };
}

