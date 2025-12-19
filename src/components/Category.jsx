import React from "react";
import Wrapper from "./Wrapper";
import { useNewsContext } from "../context/NewsContext";

const Category = () => {
  const { setNews, fetchNews } = useNewsContext();

  const Categeries = [
    "business",
    "enntertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  const handelClick = async (e) => {
    const Cat = e.target.value;
    const data = await fetchNews(`/everythin?q=${Cat}`);
    setNews(data.articles);
  };

  return (
    <div className="sticky top-2 z-40 bg-base-300 mt-1">
      <Wrapper>
        <div className="m-auto flex gap-3.5  w-fit max-w-full overflow-x-auto p-6 scrollbar-none ">
          {Categeries.map((Categery) => {
            return (
              <button
                
                onClick={handelClick}
                value={Categeries}
                className="btn btn-soft btn-primary"
              >
                {Categery}
              </button>
            );
          })}
        </div>
      </Wrapper>
    </div>
  );
};

export default Category;
