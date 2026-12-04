import { site } from "../config.js";
import { usePageMeta } from "../usePageMeta.js";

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

const draft = [
  "Hi Jerry,",
  "",
  ...include.flatMap((item) => [`${item}:`, ""]),
]
  .join("\r\n")
  .trimEnd();

function mailtoHref(email) {
  const subject = encodeURIComponent("Website help");
  const body = encodeURIComponent(draft);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="email-button-icon">
      <path
        d="M4 10h12M11 5l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  usePageMeta("/contact");

  return (
    <div className="wrap">
      <h1>Contact</h1>
      <p className="lede">
        Email me directly. I work alone, so I read and reply to every message
        myself.
      </p>
      <p className="contact-actions">
        <a className="email-button" href={mailtoHref(site.email)}>
          {site.email}
          <ArrowIcon />
        </a>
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
