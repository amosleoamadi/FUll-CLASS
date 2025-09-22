import React from "react";
import styled from "styled-components";
import { TopRating } from "../movie_data_full";
import { useNavigate } from "react-router-dom";

const TopRated = () => {
  const nav = useNavigate();
  return (
    <TopRatedContent>
      <h2>Top Rated</h2>
      <TopratedMovies>
        {TopRating.map((item, index) => (
          <TopRatedContainer
            key={index}
            onClick={() => nav(`movies/TopRating/${index}`)}
          >
            <RatedMovies>
              <img src={item?.image} alt="" />
            </RatedMovies>
            <h3>{item.title}</h3>
            <p>{item.rating}⭐</p>
            <h4>{item.genre}</h4>
          </TopRatedContainer>
        ))}
      </TopratedMovies>
    </TopRatedContent>
  );
};

export default TopRated;
const TopRatedContent = styled.div`
  width: 100%;
  height: 90%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  h2 {
    font-size: 1.5rem;
  }
`;
const TopratedMovies = styled.div`
  width: 100%;
  height: 90%;
  min-height: max-content;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;
const TopRatedContainer = styled.div`
  width: 24%;
  height: 400px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  cursor: pointer;
`;
const RatedMovies = styled.div`
  width: 100%;
  height: 320px;

  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
`;
