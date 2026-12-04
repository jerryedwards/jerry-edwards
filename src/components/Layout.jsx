import { useLayoutEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { site } from "../config.js";

export default function Layout() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="page">
      <header className="site-header">
        <div className="wrap header-row">
          <NavLink to="/" className="wordmark" end>
            {site.name}
          </NavLink>
          <nav aria-label="Primary">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>
            {site.name}. {site.tagline} for small businesses that need a little
            help with their website. Vancouver, BC, Canada.
          </p>
        </div>
      </footer>
    </div>
  );
}
