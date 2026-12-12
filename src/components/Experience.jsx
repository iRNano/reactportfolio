import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Heading from "../shared/Heading";
import Button from "../shared/Button";
import { experience } from "../data/experience";

// three.js lives in its own lazily loaded chunk.
const TrailScene = lazy(() => import("./mountains/TrailScene"));

const STEP_VH = 90; // scroll distance between waypoints
const stopCount = experience.length + 1; // every landmark, then the summit

const Experience = () => {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const altitudeRef = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  // Scroll position inside the section -> 0..1 progress along the trail.
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / travel, 0), 1);
      progressRef.current = p;
      setActive(Math.round(p * (stopCount - 1)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Only load and render the 3D scene when the section is near the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "50% 0px" }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((index) => {
    const el = sectionRef.current;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: el.offsetTop + (travel * index) / (stopCount - 1),
      behavior: "smooth",
    });
  }, []);

  const atSummit = active === experience.length;

  return (
    <Section
      id="experience"
      ref={sectionRef}
      style={{ height: `calc(100vh + ${(stopCount - 1) * STEP_VH}vh)` }}
    >
      <Sticky>
        <SceneLayer aria-hidden="true">
          {inView && (
            <Suspense fallback={null}>
              <TrailScene
                active={inView}
                count={experience.length}
                activeIndex={active}
                progressRef={progressRef}
                altitudeRef={altitudeRef}
              />
            </Suspense>
          )}
          <Vignette />
        </SceneLayer>

        <Header>
          <Heading.H0 location="title" style={{ margin: 0 }}>
            Experience
          </Heading.H0>
          <Subtitle>From the support desk to senior frontend, since 2016</Subtitle>
        </Header>

        <Rail aria-label="Career landmarks">
          <Altitude>
            <span>ALT</span>
            <strong ref={altitudeRef}>—</strong>
          </Altitude>
          <ol>
            {experience.map((job, i) => (
              <li key={job.period}>
                <Dot
                  type="button"
                  $active={i === active}
                  $passed={i < active}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className="label">{job.rail}</span>
                </Dot>
              </li>
            ))}
            <li>
              <Dot
                type="button"
                $summit
                $active={atSummit}
                aria-current={atSummit ? "step" : undefined}
                onClick={() => goTo(experience.length)}
              >
                <span className="label">Summit</span>
              </Dot>
            </li>
          </ol>
        </Rail>

        <Cards>
          {experience.map((job, i) => {
            const tab = i === active ? 0 : -1;
            return (
              <Panel key={job.period} $visible={i === active} aria-hidden={i !== active}>
                <Eyebrow>
                  {job.landmark} · {job.period}
                </Eyebrow>
                <Heading.H3 style={{ margin: "0.6rem 0 0.15rem" }}>{job.role}</Heading.H3>
                <Company>{job.company}</Company>
                {job.impact && <Impact>{job.impact}</Impact>}
                <Points>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </Points>
                <Tags>
                  {job.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </Tags>
                {i === experience.length - 1 && (
                  <Actions>
                    <a href="#projects" tabIndex={tab}>
                      <Button size="small" margin="none">See side projects</Button>
                    </a>
                  </Actions>
                )}
              </Panel>
            );
          })}
          <Panel $visible={atSummit} aria-hidden={!atSummit}>
            <Eyebrow>Summit · Next</Eyebrow>
            <Heading.H3 style={{ margin: "0.6rem 0 0.25rem" }}>
              Your remote team.
            </Heading.H3>
            <Desc>
              Senior frontend developer for React and TypeScript products, mostly
              in fintech, with an AI-augmented workflow that takes epics from
              analysis to merge request. Based in the Philippines (UTC+8) and used
              to working with distributed teams.
            </Desc>
            <Email>valdepenas.adrian@gmail.com</Email>
            <Actions>
              <a href="mailto:valdepenas.adrian@gmail.com" tabIndex={atSummit ? 0 : -1}>
                <Button size="small" margin="none">Email me</Button>
              </a>
              <a
                href="https://www.linkedin.com/in/adrianvaldepenas/"
                target="_blank"
                rel="noreferrer"
                tabIndex={atSummit ? 0 : -1}
              >
                <Button size="small" margin="x">LinkedIn</Button>
              </a>
            </Actions>
          </Panel>
        </Cards>
      </Sticky>
    </Section>
  );
};

export default Experience;

const Section = styled.section`
  position: relative;
  background: ${(props) => props.theme.darkblue};
`;

const Sticky = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
`;

const SceneLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;

// Darkens the edges so text stays readable and the section blends in.
const Vignette = styled.div`
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, ${(p) => p.theme.darkblue} 0%, transparent 22%, transparent 80%, ${(p) => p.theme.darkblue} 100%),
    linear-gradient(to right, rgba(48, 60, 65, 0.75) 0%, transparent 45%);
`;

const Header = styled.header`
  position: absolute;
  top: 120px;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 1;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);

  @media (max-width: 767px) {
    top: 90px;
  }
`;

const Subtitle = styled.p`
  margin: 0.75rem 0 0;
  color: ${(p) => p.theme.mossGreen};
  font-family: ${(p) => p.theme.inconsolata};
  letter-spacing: 0.08em;
`;

const Cards = styled.div`
  position: absolute;
  left: 6%;
  top: 52%;
  width: min(380px, 88vw);
  z-index: 2;

  @media (max-width: 767px) {
    left: 50%;
    top: auto;
    bottom: 24px;
    transform: translateX(-50%);
  }
`;

const Panel = styled.article`
  position: absolute;
  inset: auto 0 auto 0;
  top: 0;
  transform: translateY(${(p) => (p.$visible ? "-50%" : "-44%")});
  opacity: ${(p) => (p.$visible ? 1 : 0)};
  visibility: ${(p) => (p.$visible ? "visible" : "hidden")};
  transition: opacity 0.45s ease, transform 0.45s ease, visibility 0.45s;
  padding: 1.25rem 1.25rem 1.5rem;
  background: rgba(48, 60, 65, 0.78);
  backdrop-filter: blur(8px);
  border-left: 3px solid ${(p) => p.theme.mintgreen};
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);

  @media (max-width: 767px) {
    top: auto;
    bottom: 0;
    transform: translateY(${(p) => (p.$visible ? "0" : "12px")});
    padding: 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: opacity 0.2s, visibility 0.2s;
  }
`;

const Eyebrow = styled.div`
  font-family: ${(p) => p.theme.inconsolata};
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${(p) => p.theme.mintgreen};
`;

const Company = styled.div`
  color: ${(p) => p.theme.mossGreen};
  font-family: ${(p) => p.theme.inconsolata};
  margin-bottom: 0.75rem;
`;

const Impact = styled.p`
  color: ${(p) => p.theme.mintgreen};
  font-weight: 600;
  margin: 0 0 0.6rem;
`;

const Points = styled.ul`
  margin: 0 0 0.9rem;
  padding-left: 1.1rem;
  color: ${(p) => p.theme.cream};
  font-size: 0.9rem;
  line-height: 1.45;

  li + li {
    margin-top: 0.35rem;
  }

  @media (max-width: 767px) {
    font-size: 0.85rem;

    /* Keep phone cards short so the landmark stays visible above them */
    li:nth-child(n + 3) {
      display: none;
    }
  }
`;

const Email = styled.p`
  color: white;
  font-family: ${(p) => p.theme.inconsolata};
  margin: 0 0 0.75rem;
  user-select: all;
`;

const Desc = styled.p`
  color: ${(p) => p.theme.cream};
  margin: 0 0 0.75rem;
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

const Rail = styled.nav`
  position: absolute;
  right: 4%;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  font-family: ${(p) => p.theme.inconsolata};

  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column-reverse; /* summit at the top */
    gap: 1.6rem;
    border-right: 1px dashed rgba(128, 237, 182, 0.4);
    padding-right: 0;
  }

  @media (max-width: 767px) {
    top: 200px;
    right: 50%;
    transform: translateX(50%);

    ol {
      flex-direction: row;
      border-right: none;
      border-bottom: 1px dashed rgba(128, 237, 182, 0.4);
      gap: 1.25rem;
      padding-bottom: 6px;
    }
  }
`;

const Altitude = styled.div`
  text-align: right;
  margin-bottom: 1.5rem;
  color: ${(p) => p.theme.mossGreen};
  font-size: 0.7rem;
  letter-spacing: 0.15em;

  strong {
    display: block;
    color: white;
    font-size: 1.1rem;
    letter-spacing: 0.05em;
    font-weight: normal;
  }

  @media (max-width: 767px) {
    display: none;
  }
`;

const Dot = styled.button`
  position: relative;
  display: block;
  width: 12px;
  height: 12px;
  margin-right: -7px;
  padding: 0;
  border-radius: ${(p) => (p.$summit ? "2px" : "50%")};
  border: 2px solid ${(p) => p.theme.mintgreen};
  background: ${(p) => (p.$active || p.$passed ? p.theme.mintgreen : p.theme.darkblue)};
  box-shadow: ${(p) => (p.$active ? "0 0 0 5px rgba(128, 237, 182, 0.25)" : "none")};
  cursor: pointer;
  transition: background 0.3s, box-shadow 0.3s;

  .label {
    position: absolute;
    right: 22px;
    top: 50%;
    transform: translateY(-50%);
    white-space: nowrap;
    font-size: 0.8rem;
    color: ${(p) => (p.$active ? "white" : "rgba(255, 255, 255, 0.55)")};
    transition: color 0.3s;
  }

  &:hover .label,
  &:focus-visible .label {
    color: white;
  }

  @media (max-width: 767px) {
    margin: 0 0 -7px;

    .label {
      display: none;
    }
  }
`;
