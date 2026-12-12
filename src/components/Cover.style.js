import styled from "styled-components";
import profilepic from "../assets/images/profilepic.jpeg";

export const ContentDiv = styled.div`
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  @media all and (max-width: 767px) {
    text-align: center;
  }
`;

// Sits above the 3D mountains; text shadow keeps it readable over snow.
export const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);
`;

export const ProfilePic = styled.img.attrs({
  src: profilepic,
})`
  max-width: 350px;
  border-radius: 50%;
  filter: grayscale(60%);
  &:hover {
    filter: grayscale(0%);
  }
  //lg
  @media all and (min-width: 1200px) {
    max-width: 350px;
  }
  //md
  @media all and (max-width: 1199) {
    max-width: 300px;
  }
  //sm
  @media all and (max-width: 991px) {
    max-width: 250pxpx;
  }

  //xs
  @media all and (max-width: 767px) {
    max-width: 230px;
  }
`;

export const IconSizes = styled.div`
  // width: 120px;
  display: flex;
  // justify-content: space-between;

  //sm
  @media all and (max-width: 991px) {
    // margin: 0 auto;
    justify-content:center;
  }
  // @media all and (max-width: 767px){
  //     margin: 0 auto;
  // }
  
  a{
    padding: 0 .5em;
  }
  .icons {
    margin: 5% 5% 0 0;

    //lg
    @media all and (min-width: 1200px) {
      max-width: 35px;
    }
    //md
    @media all and (max-width: 1199px) {
      max-width: 30px;
    }
    //sm
    @media all and (max-width: 991px) {
      max-width: 30px;
    }

    //xs
    @media all and (max-width: 767px) {
      text-align: center;
      max-width: 30px;
    }
  }
`;

export const Tagline = styled.p`
  margin: 0.35rem 0 0;
  color: ${(props) => props.theme.cream};
  opacity: 0.85;
  font-family: ${(props) => props.theme.inconsolata};
  letter-spacing: 0.04em;
`;
