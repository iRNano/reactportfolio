import Navbar from "./layouts/Navbar";
import Cover from "./components/Cover";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./layouts/Footer";
import { ThemeProvider } from "styled-components";
import * as theme from "./config/theme";
import Wrapper from "./layouts/Wrapper";

const App = () => {
  return (

      <ThemeProvider theme={theme}>
        <Wrapper>
          <Navbar></Navbar>
          <Cover></Cover>
          <Experience></Experience>
          <Projects></Projects>
          <Skills></Skills>
          <Footer></Footer>
        </Wrapper>
      </ThemeProvider>

  );
};

export default App;
