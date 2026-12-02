import { useEffect } from "react";
import { site } from "../config.js";

const include = [
  "Your company name",
  "The site or app URL",
  "Where it lives (WordPress, Shopify, Webflow, a custom app, and so on)",
  "What is broken, or what you want built",
  "A screenshot, the exact page, or the error text",
  "Whether you can grant access to the site, hosting, or code",
  "Deadlines (if applicable)",
];

const expect = [
  "Whether the work is a fit",
  "Any further information I need to scope the change fully",
  "A rough range of hours I think the work will take",
  "A quote, if I already have everything I need to price it",
];

export default function Contact() {
  useEffect(() => {
    document.title = `Contact — ${site.name}`;
  }, []);

  return (
    <div className="wrap">
      <h1>Contact</h1>
      <p className="lede">
        Email me directly. I work alone, so I read and reply to every message
        myself.
      </p>
      <p className="email-line">
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <section aria-labelledby="include-heading">
        <h2 id="include-heading">What to include</h2>
        <ul className="include">
          {include.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="expect" aria-labelledby="expect-heading">
        <h2 id="expect-heading">What to expect</h2>
        <ul className="include">
          {expect.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="expect-note">
          Nothing starts until you agree to the scope and the price.
        </p>
      </section>
    </div>
  );
}
