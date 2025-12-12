// Header.jsx
import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

// Simple hook to detect scroll direction (up/down)
function useScrollDirection() {
  const [direction, setDirection] = useState(null);

  useEffect(() => {
    let lastScrollY = window.pageYOffset;

    const onScroll = () => {
      const currentY = window.pageYOffset;
      const newDirection = currentY > lastScrollY ? "down" : "up";

      if (
        newDirection !== direction &&
        Math.abs(currentY - lastScrollY) > 10
      ) {
        setDirection(newDirection);
      }

      lastScrollY = currentY > 0 ? currentY : 0;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [direction]);

  return direction;
}

const navLinks = [
  { to: "/", label: "Home", exact: true },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const scrollDirection = useScrollDirection();
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // hide header when tab is not visible
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileOpen]);

  const shouldHide = scrollDirection === "down" || !isTabVisible;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur transition-transform duration-300 ${shouldHide ? "-translate-y-full" : "translate-y-0"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo + Tagline */}
        <Link
          to="/"
          className="flex items-center gap-3 px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors"
          aria-label="AZTechData home"
        >
          {/* CSS-based logo: colored square + initials */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600">
            <span className="text-sm font-semibold tracking-wide text-white">
              AZ
            </span>
          </div>
          <div className="leading-tight">
            <div className="text-xl font-semibold text-slate-900">
              AZTechData
            </div>
            <div className="text-[12px] font-normal text-slate-500">
              Data • Cloud • AI Solutions
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.exact}
              className="group relative"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`transition-colors ${isActive
                      ? "text-indigo-700 font-semibold"
                      : "text-slate-700 group-hover:text-indigo-600"
                      }`}
                  >
                    {link.label}
                  </span>
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-indigo-600 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </>
              )}
            </NavLink>
          ))}

          {/* CTA button */}
          <Link to="/contact" className="ml-6">
            <button className="relative inline-block font-medium group py-2 px-4">
              <span className="absolute inset-0 w-full h-full transition duration-300 ease-out transform translate-x-1 translate-y-1 bg-indigo-600 group-hover:translate-x-0 group-hover:translate-y-0"></span>
              <span className="absolute inset-0 w-full h-full bg-white border border-indigo-600 group-hover:bg-indigo-50"></span>
              <span className="relative text-indigo-600">Request a Quote</span>
            </button>
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div className="absolute left-0 top-full mt-2 w-full border-b bg-white shadow-md md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.exact}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium ${isActive ? "text-indigo-700" : "text-slate-700"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="mt-2">
                <button className="relative inline-block font-medium group py-2 px-4 w-full text-center">
                  <span className="absolute inset-0 w-full h-full transition duration-300 ease-out transform translate-x-1 translate-y-1 bg-indigo-600 group-hover:translate-x-0 group-hover:translate-y-0"></span>
                  <span className="absolute inset-0 w-full h-full bg-white border border-indigo-600 group-hover:bg-indigo-50"></span>
                  <span className="relative text-indigo-600">Request a Quote</span>
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
