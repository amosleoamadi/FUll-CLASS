import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import {
  popular,
  seriesData,
  TopRating,
  TopTrending,
} from "../movie_data_full";
import { BiArrowBack } from "react-icons/bi";

const AllMobiesOverView = () => {
  const { section, movieindex } = useParams();
  const nav = useNavigate();

  const setOfarr = {
    TopRating,
    TopTrending,
    seriesData,
    popular,
  };
  const data = setOfarr[section] || [];
  const movies = data[Number(movieindex)];

  if (!movies) {
    return <h2>Movie not found</h2>;
  }
  return (
    <MoviesOverviemContent
      style={{
        backgroundImage: `url(${movies.image})`,
        backgroundSize: "cover",
      }}
    >
      <MovieBgCover>
        <BiArrowBack
          style={{ fontSize: 25, color: "white", cursor: "pointer" }}
          onClick={() => nav(-1)}
        />
        <Holder>
          <MovieContainer>
            <img src={movies.image} alt="" />
          </MovieContainer>
          <MovieTitleHolder>
            <div className="top">
              <h2>{movies.title}</h2>
              <p>{movies.genre}</p>
            </div>
            <button className="btn_watch">Watch Now</button>
          </MovieTitleHolder>
        </Holder>
      </MovieBgCover>
    </MoviesOverviemContent>
  );
};

export default AllMobiesOverView;
const MoviesOverviemContent = styled.div`
  width: 100%;
  height: 100%;
`;
const MovieBgCover = styled.div`
  width: 100%;
  height: 100%;
  background-color: #00000083;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;
`;
const MovieContainer = styled.div`
  width: 300px;
  height: 400px;
  background-color: gray;

  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
`;
const MovieTitleHolder = styled.div`
  width: 50%;
  height: 400px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;

  .top {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    h2 {
      font-size: 2rem;
      color: white;
    }

    p {
      font-size: 1.3rem;
      color: white;
    }
  }

  .btn_watch {
    width: 10rem;
    height: 2.5rem;
    border: none;
    background-color: white;
    cursor: pointer;
    transform: scale(1);

    &:hover {
      transform: scale(1.1);
      transition: all 300ms ease;
    }
  }
`;
const Holder = styled.div`
  width: 100%;
  height: 90%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
