import { useEffect } from "react";
import { site } from "../config.js";

export default function About() {
  useEffect(() => {
    document.title = `About — ${site.name}`;
  }, []);

  return (
    <div className="wrap">
      <h1>About</h1>
      <div className="about">
        <img
          className="portrait"
          src="/jerry-edwards.jpg"
          alt="Jerry Edwards"
        />
        <div>
          <p className="lede">
            I am a focused and free-spirited person, originally from the UK and
            now living in Vancouver, BC, Canada.
          </p>
          <p className="about-body">
            I have been building and fixing software since 2017, working across
            different tech fields and sectors. A passion for problem solving and
            helping people led me to become an independent consultant for small
            companies that need website adjustments and custom, bespoke work.
          </p>
          <p className="about-link">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
