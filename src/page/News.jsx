import  { useEffect  } from "react";
import Wrapper from "../components/Wrapper";
import NewsCard from "../components/NewsCard";
import { useNewsContext } from "../context/NewsContext";


const News = () => {

  const {news, setNews, fetchNews} = useNewsContext();
  

  useEffect(() => {
    (async()=>{
  const data = await fetchNews()
  setNews(data.articles)
  
    })()
  }, [fetchNews,setNews]);

  return (
    <Wrapper>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-4 mt-8">
        {news.map((newsDetails, index)=>{
          if(!newsDetails.urlToImage) return null;
          return(
            <NewsCard key={index} details={newsDetails} />
          )
        })}
      </div>
    </Wrapper>
  );
};

export default News;
