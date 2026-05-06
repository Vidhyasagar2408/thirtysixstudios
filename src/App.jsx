import "./index.css";
import Canvas from "./Canvas";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll();
  }, []);

  return (
    <>
      <div className="page1">
        {/* {data[0].map((canvasdets, idx) => {
          return <Canvas key={idx} details={canvasdets} />;
        })} */}
        <div className="nav-container">
          <nav className="nav">
            <div className="brand">
              <h2>thirtysixstudios</h2>
            </div>
            <div className="link">
              {["Home", "About", "Projects", "Contact"].map((link, idx) => {
                return (
                  <a key={idx} href={`#${link.toLowerCase()}`}>
                    {link}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
        <div className="hero">
          <div className="hero-text">
            <h3>
              At Thirtysixstudio, we build digital assets and immersive
              experiences for purposeful brands.
            </h3>
            <p>
              We're a boutique production studio focused on design, animation,
              and technology, constantly rethinking what digital craft can do
              for present-day ads and campaigns.
            </p>
            <h6>Scroll</h6>
          </div>
          <div className="hero-circle"></div>
        </div>
        <div className="large-text">
          <h1>Thirtysixstudio</h1>
        </div>
      </div>
      <div className="page2">
        
      </div>
    </>
  );
};

export default App;
