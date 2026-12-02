import { useEffect } from "react";
import { Link } from "react-router-dom";
import { siteTitle } from "../config.js";

const services = [
  {
    title: "Website maintenance",
    detail:
      "Updates, content changes, and the small chores that keep an existing site running.",
  },
  {
    title: "Bug fixes and repairs",
    detail:
      "Broken pages, forms that fail, layout problems, and errors that show up after a deploy.",
  },
  {
    title: "Custom components",
    detail:
      "A new section, widget, or piece of interface on a site you already have.",
  },
  {
    title: "API integrations",
    detail:
      "Connect a site or app to another service: payments, email, a CRM, a calendar, or an internal tool.",
  },
  {
    title: "Small SaaS feature changes",
    detail:
      "A focused change to an existing web app, scoped to one feature rather than a rebuild.",
  },
  {
    title: "One-off pages, forms, and admin tweaks",
    detail: "A landing page, a form, or a small adjustment to an admin screen.",
  },
  {
    title: "New websites",
    detail: "A small site or a basic profile page, like this one.",
  },
];

const steps = [
  "Email me what is broken or what you want built.",
  "We agree on a small scope.",
  "I ship the change.",
];

export default function Home() {
  useEffect(() => {
    document.title = siteTitle;
  }, []);

  return (
    <div className="wrap">
      <h1>
        Need a new website, or a fix for your existing one?
        <br />
        I've got you covered.
      </h1>
      <p className="lede">
        I am an independent consultant helping small businesses just like you. I
        care about companies that need a little extra help to maintain or update
        their website, or that need a simple site to start with. The job might
        be a repair, a content change, a custom component, an API connection, or
        a basic profile page. Whatever it is, I can help you with that.
      </p>

      <section aria-labelledby="services-heading">
        <h2 id="services-heading" className="section-label">
          What I can help with
        </h2>
        <ol className="services">
          {services.map((service, index) => (
            <li key={service.title}>
              <span className="service-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="split" aria-labelledby="audience-heading">
        <div>
          <h2 id="audience-heading">Who this is for</h2>
          <p>
            Individual small businesses that already have a website and need a
            little extra help to maintain it or get something updated, or that
            need a simple profile page to start with. You talk to me directly.
            There is no team behind this, and the job can be as small as one
            fix.
          </p>
        </div>
        <div>
          <h2>How it works</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <p className="closing">
        <Link to="/contact">Contact me</Link> with the site and what you need
        changed.
      </p>
    </div>
  );
}
