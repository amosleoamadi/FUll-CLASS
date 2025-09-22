import React from "react";
import styled from "styled-components";
import { TopTrending } from "../movie_data_full";
import { useNavigate } from "react-router-dom";

const Trending = () => {
  const nav = useNavigate();
  return (
    <TrendingMoviesContent>
      <h2>Top Trending</h2>
      <TopTrendingContent>
        {TopTrending.map((item, index) => (
          <TopTrendingMovies
            key={index}
            onClick={() => nav(`movies/TopTrending/${index}`)}
          >
            <TrendinMovPic>
              <img src={item?.image} alt="" />
            </TrendinMovPic>
            <h3>{item.title}</h3>
            <p>{item.rating}⭐</p>
            <h4>{item.genre}</h4>
          </TopTrendingMovies>
        ))}
      </TopTrendingContent>
    </TrendingMoviesContent>
  );
};

export default Trending;
const TrendingMoviesContent = styled.div`
  width: 100%;
  height: 80%;
  min-height: max-content;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  h2 {
    font-size: 1.5rem;
  }
`;
const TopTrendingContent = styled.div`
  width: 100%;
  height: 90%;
  min-height: max-content;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;
const TopTrendingMovies = styled.div`
  width: 24%;
  height: 400px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  cursor: pointer;
`;
const TrendinMovPic = styled.div`
  width: 100%;
  height: 320px;

  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
`;
