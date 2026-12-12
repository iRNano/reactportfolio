import { lazy, Suspense, useEffect, useRef, useState } from "react";
import styled from "styled-components";

// three.js is loaded in its own chunk so the rest of the page renders first.
const MountainScene = lazy(() => import("./MountainScene"));

const MountainBackdrop = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  // Stop rendering frames while the hero is scrolled out of view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Backdrop ref={ref} aria-hidden="true">
      <Suspense fallback={null}>
        <MountainScene active={visible} />
      </Suspense>
      <Fade />
    </Backdrop>
  );
};

export default MountainBackdrop;

const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
`;

// Blends the bottom of the scene into the Skills section.
const Fade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 55%,
    ${(props) => props.theme.darkblue} 100%
  );
`;
