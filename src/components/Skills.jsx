import styled from "styled-components";
import Heading from "../shared/Heading";

// Grouped from the current CV.
const groups = [
  {
    name: "Core",
    items: ["TypeScript", "JavaScript", "React", "Redux Toolkit", "HTML", "CSS"],
  },
  {
    name: "Styling & UI",
    items: ["Sass", "Styled Components", "Ant Design", "Bootstrap", "Zeplin"],
  },
  {
    name: "Testing & tooling",
    items: ["Jest", "React Testing Library", "MSW", "Storybook", "Lerna", "Husky"],
  },
  {
    name: "Platforms",
    items: ["Sitecore (Headless)", "REST API integration", "Git"],
  },
  {
    name: "Ways of working",
    items: ["Root-cause analysis", "Code reviews", "Agile delivery", "Distributed teams"],
  },
];

const Skills = () => (
  <Section id="skills">
    <Heading.H0 location="title" style={{ margin: 0, textAlign: "center" }}>
      Skills
    </Heading.H0>
    <Subtitle>What's in the pack</Subtitle>
    <Grid>
      {groups.map((g) => (
        <Group key={g.name}>
          <h3>{g.name}</h3>
          <ul>
            {g.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Group>
      ))}
    </Grid>
  </Section>
);

export default Skills;

const Section = styled.section`
  background: ${(p) => p.theme.darkblue};
  padding: 4rem 1.25rem 6rem;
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
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
  gap: 2rem 1.5rem;
  max-width: 1120px;
  margin: 0 auto;
`;

const Group = styled.div`
  h3 {
    margin: 0 0 0.75rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px dashed rgba(128, 237, 182, 0.45);
    color: ${(p) => p.theme.mintgreen};
    font-family: ${(p) => p.theme.inconsolata};
    font-size: 1rem;
    font-weight: normal;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    color: white;
    font-family: ${(p) => p.theme.inconsolata};
    padding: 0.2rem 0;
  }
`;
