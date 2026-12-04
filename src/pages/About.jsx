import { site } from "../config.js";
import { usePageMeta } from "../usePageMeta.js";

export default function About() {
  usePageMeta("/about");

  return (
    <div className="wrap about-wrap">
      <h1>About</h1>
      <div className="about">
        <div className="about-copy">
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
        <img
          className="portrait"
          src="/jerry-edwards.jpg"
          alt="Jerry Edwards"
          width={829}
          height={1024}
        />
      </div>
    </div>
  );
}
