import React from "react";
import styled from "styled-components";
import { Carousel } from "antd";
import { MovieData } from "../movie_data_full";

const Carousels = () => {
  return (
    <CarouselContainer>
      <Carousel
        className="content"
        autoplay={{ dotDuration: true }}
        autoplaySpeed={2000}
      >
        {MovieData.map((item, index) => (
          <Moviecontainer key={index}>
            <img src={item.image} alt="" />
          </Moviecontainer>
        ))}
      </Carousel>
    </CarouselContainer>
  );
};

export default Carousels;
const CarouselContainer = styled.div`
  width: 100%;
  height: 600px;
  /* background-color: gray; */

  .content {
    width: 100%;
    height: 100%;
  }
`;
const Moviecontainer = styled.div`
  width: 100%;
  height: 600px;
  /* background-color: #000; */

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
