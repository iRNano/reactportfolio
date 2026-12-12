import { useEffect, useState } from "react";
import { Row } from "antd";
import "antd/dist/antd.css";

import Wrapper from "../layouts/Wrapper";

//images

import github from "../assets/images/githubgray.png";
import linkedin from "../assets/images/linkedingray.png";
//shared comp
import Heading from "../shared/Heading";
import Button from "../shared/Button";
import StyledAntDLayout from "../shared/StyledAntDLayout";
import { getCV } from "../helper";
import { ContentDiv, HeroContent, ProfilePic, IconSizes, Tagline } from "./Cover.style";
import MountainBackdrop from "./mountains/MountainBackdrop";

const Cover = () => {
  const [cv, setCV] = useState(null);

  useEffect(() => {
    // localStorage can throw (blocked storage, sandboxed frames).
    let cached = null;
    try {
      cached = localStorage.getItem("cv_links");
    } catch {}
    if (cached) {
      setCV(JSON.parse(cached));
      return;
    }
    getCV()
      .then((links) => {
        if (links) setCV({ view: links.viewLink, download: links.downloadLink });
      })
      .catch(() => {});
  }, []);

  return (
    <Wrapper>
      <ContentDiv>
        <MountainBackdrop />
        <HeroContent>
          <Row justify="center" gutter={24} style={{ margin: 0 }}>
            <StyledAntDLayout.StyledCol
              location="profilepic"
              lg={{ span: 10 }}
              xl={{ span: 10 }}
              xs={{ offset: 0, span: 24 }}
            >
              <ProfilePic></ProfilePic>
            </StyledAntDLayout.StyledCol>
            <StyledAntDLayout.StyledCol lg={{ span: 10 }} xs={{ span: 24 }}>
              <Heading.H1 style={{ margin: 0 }}>Adrian </Heading.H1>
              <Heading.H1 style={{ margin: 0 }}>Valdepeñas</Heading.H1>
              <Heading.H4 style={{ margin: "0.4rem 0 0", fontSize: "1.3rem" }}>Senior Frontend Developer</Heading.H4>
              <Tagline>React · TypeScript · Fintech</Tagline>
              <Tagline>Open to remote roles · UTC+8</Tagline>
              {cv && (
                <a href={cv.view || cv.download} download target="_blank">
                  <Button size="small" location="landing" margin="y">
                    Download Resume
                  </Button>
                </a>
              )}
              <IconSizes>
                <a href="https://github.com/iRNano" target="_blank">
                  <img className="icons" src={github}></img>
                </a>
                <a
                  href="https://www.linkedin.com/in/adrianvaldepenas/"
                  target="_blank"
                >
                  <img className="icons" src={linkedin}></img>
                </a>
              </IconSizes>
            </StyledAntDLayout.StyledCol>
          </Row>
        </HeroContent>
      </ContentDiv>
    </Wrapper>
  );
};

export default Cover;
