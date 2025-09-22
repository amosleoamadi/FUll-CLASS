import React from "react";
import styled from "styled-components";
import { popular } from "../movie_data_full";
import { useNavigate } from "react-router-dom";

const Popular = () => {
  const nav = useNavigate();
  return (
    <PopularMoviescontent>
      <h2>Popular</h2>
      <PopularContent>
        {popular.map((item, index) => (
          <PopularMovies
            key={index}
            onClick={() => nav(`movies/popular/${index}`)}
          >
            <PopularMovPic>
              <img src={item?.image} alt="" />
            </PopularMovPic>
            <h3>{item.title}</h3>
            <p>{item.rating}⭐</p>
            <h4>{item.genre}</h4>
          </PopularMovies>
        ))}
      </PopularContent>
    </PopularMoviescontent>
  );
};

export default Popular;
const PopularMoviescontent = styled.div`
  width: 100%;
  height: 90%;
  min-height: max-content;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  h2 {
    font-size: 1.5rem;
  }
`;
const PopularContent = styled.div`
  width: 100%;
  height: 90%;
  min-height: max-content;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;
const PopularMovies = styled.div`
  width: 24%;
  height: 400px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  cursor: pointer;
`;
const PopularMovPic = styled.div`
  width: 100%;
  height: 320px;

  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
`;
