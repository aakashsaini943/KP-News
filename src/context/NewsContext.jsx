import { createContext, useContext, useState } from "react";
import api from "../config/axios";

const NewsContext = createContext();

const NewsContextProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [Loading, setLoadin] = useState(false);

  const fetchNews = async (url = "/everything?q=india") => {
    setLoadin(true);

    try {
      const response = await api.get(
        `${url}&apiKey=${import.meta.env.VITE_API_KEY}`
      );

      setLoadin(false);
      return response.data;
    } catch (error) {
      console.log(error);
      setLoadin(false);
    }
  };

  const value = {
    news,
    setNews,
    fetchNews,
    Loading,
  };

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
};

const useNewsContext = () => {
  return useContext(NewsContext);
};

export { NewsContextProvider, useNewsContext };
