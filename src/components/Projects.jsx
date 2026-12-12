import styled from "styled-components";
import Heading from "../shared/Heading";
import Button from "../shared/Button";
import { projects } from "../data/projects";

// Personal projects, shown as "side trails" below the career climb.
const Projects = () => (
  <Section id="projects">
    <Heading.H0 location="title" style={{ margin: 0, textAlign: "center" }}>
      Side trails
    </Heading.H0>
    <Subtitle>Personal projects</Subtitle>

    <Grid>
      {projects.map((p) => (
        <Card key={p.title}>
          <Thumb src={p.thumbnail} alt={`${p.title} screenshot`} loading="lazy" />
          <Body>
            <Heading.H3 style={{ margin: "0 0 0.4rem" }}>{p.title}</Heading.H3>
            <Desc>{p.desc}</Desc>
            <Tags>
              {p.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </Tags>
            <Actions>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer">
                  <Button size="small" margin="none">View Website</Button>
                </a>
              )}
              <a href={p.repo} target="_blank" rel="noreferrer">
                <Button size="small" margin={p.link ? "x" : "none"}>View Code</Button>
              </a>
            </Actions>
          </Body>
        </Card>
      ))}
    </Grid>
  </Section>
);

export default Projects;

const Section = styled.section`
  background: ${(p) => p.theme.darkblue};
  padding: 5rem 1.25rem 6rem;
  scroll-margin-top: 80px;
`;

const Subtitle = styled.p`
  margin: 0.75rem 0 2.5rem;
  text-align: center;
  color: ${(p) => p.theme.mossGreen};
  font-family: ${(p) => p.theme.inconsolata};
  letter-spacing: 0.08em;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 1.5rem;
  max-width: 1120px;
  margin: 0 auto;
`;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.04);
  border-left: 3px solid ${(p) => p.theme.mintgreen};
`;

const Thumb = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  filter: grayscale(40%);
  transition: filter 0.25s;

  ${Card}:hover & {
    filter: none;
  }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.1rem 1.1rem 1.3rem;
`;

const Desc = styled.p`
  color: ${(p) => p.theme.cream};
  margin: 0 0 0.9rem;
  flex: 1;
`;

const Tags = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0;
  margin: 0 0 1rem;

  li {
    font-family: ${(p) => p.theme.inconsolata};
    font-size: 0.7rem;
    color: ${(p) => p.theme.cream};
    border: 1px solid rgba(243, 237, 234, 0.3);
    padding: 0.1rem 0.45rem;
  }
`;

const Actions = styled.div`
  display: flex;
`;
