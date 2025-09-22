import React from "react";
import styled from "styled-components";
import { seriesData } from "../movie_data_full";
import { useNavigate } from "react-router-dom";

const SeriesMovies = () => {
  const nav = useNavigate();
  return (
    <SeriesMoviescontent>
      <h2>Series</h2>
      <SeriesContent>
        {seriesData.map((item, index) => (
          <SerieMovies
            key={index}
            onClick={() => nav(`movies/seriesData/${index}`)}
          >
            <SeriesMovPic>
              <img src={item?.image} alt="" />
            </SeriesMovPic>
            <h3>{item.title}</h3>
            <p>{item.rating}⭐</p>
            <h4>{item.genre}</h4>
          </SerieMovies>
        ))}
      </SeriesContent>
    </SeriesMoviescontent>
  );
};

export default SeriesMovies;
const SeriesMoviescontent = styled.div`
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
const SeriesContent = styled.div`
  width: 100%;
  height: 90%;
  min-height: max-content;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;
const SerieMovies = styled.div`
  width: 24%;
  height: 400px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  cursor: pointer;
`;
const SeriesMovPic = styled.div`
  width: 100%;
  height: 320px;

  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
`;
