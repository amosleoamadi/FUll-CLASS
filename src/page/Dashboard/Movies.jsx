import React from "react";
import styled from "styled-components";
import Carousels from "../../components/Movies/Carousel";
import Trending from "../../components/Movies/Trending";
import TopRated from "../../components/Movies/TopRated";
import Popular from "../../components/Movies/Popular";
import SeriesMovies from "../../components/Movies/SeriesMovies";

const Movies = () => {
  return (
    <MovieContainer>
      <Carousels />
      <Trending />
      <Popular />
      <SeriesMovies />
      <TopRated />
    </MovieContainer>
  );
};

export default Movies;
const MovieContainer = styled.div`
  width: 100%;
  height: 100%;
  min-height: max-content;
  /* background-color: blue; */
  display: flex;
  flex-direction: column;
  gap: 3rem;
  align-items: center;
  color: white;
`;
