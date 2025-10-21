import { createContext, useState, useEffect } from "react";
import axios from "axios";

// 1. Criar o contexto
export const NotasContext = createContext();

// 2. Criar o provider
export const NotasProvider = ({ children }) => {
  const [notas, setNotas] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotas = async () => {
    try {
      const response = await axios.get("http://localhost:8082/notas");
      setNotas(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotas();
  }, []);

  return (
    <NotasContext.Provider value={{ notas, setNotas, loading, fetchNotas }}>
      {children}
    </NotasContext.Provider>
  );
};