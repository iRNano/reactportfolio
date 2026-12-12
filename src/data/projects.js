import portfolioThumbnail from "../assets/images/portfolio3d.jpg";
import ngThumbnail from "../assets/images/nagrand500.png";
import polaVerseThumbnail from "../assets/images/polaverse.png";

// "Side trails": personal projects shown below the career trail.
// `link` is optional; cards without one show only the code button.
export const projects = [
  {
    title: "This portfolio",
    desc: "Procedural low-poly mountains and a scroll-driven trail built with React Three Fiber. Lazy-loaded, pauses when off-screen, respects reduced motion.",
    skills: ["React", "Three.js", "React Three Fiber", "Styled Components"],
    repo: "https://github.com/iRNano/reactportfolio",
    thumbnail: portfolioThumbnail,
  },
  {
    title: "Nagrand Resort & Spa",
    desc: "Hotel booking system with user registration and authentication, reservations and admin CRUD.",
    skills: ["React", "Express", "Node", "MongoDB"],
    link: "https://nagrandhotel.vercel.app/",
    repo: "https://github.com/iRNano/nagrandhotel",
    thumbnail: ngThumbnail,
  },
  {
    title: "Polaverse",
    desc: "Anime directory built with React.",
    skills: ["React"],
    link: "https://polaverse.vercel.app/",
    repo: "https://github.com/iRNano/polaverse",
    thumbnail: polaVerseThumbnail,
  },
];
