import React, { useState } from "react";

export default function Navbar({
  onHomeClick,
  onProjectsClick,
  onCpuClick,
  onContactsClick,
}) {
  const [open, setOpen] = useState(false);

  const BACKGROUND_COLOR = "bg-pink-100/70 backdrop-blur-md";
  const TEXT_COLOR = "text-pink-700";
  const LOGO_FONT = "font-serif italic";
  const LINK_FONT = "font-sans font-semibold tracking-wide";
  const BUTTON_BOX =
    "w-full py-3 px-4 rounded-xl shadow-md border border-pink-200 transition duration-300";

  const navLinks = [
    { label: "HOME", onClick: onHomeClick },
    { label: "PROJECTS", onClick: onProjectsClick },
    { label: "CPU SCHEDULING", onClick: onCpuClick },
    { label: "CONTACTS", onClick: onContactsClick },
  ];

  return (
    <>
      {/* MOBILE TOP NAVBAR - shows the title */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-pink-100/80 backdrop-blur-lg shadow-md p-4 flex justify-between items-center z-50">
        <div className={`text-xl font-bold ${LOGO_FONT} ${TEXT_COLOR}`}>
          Aye Account
        </div>

        {/* HAMBURGER BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="text-pink-700 focus:outline-none"
        >
          {open ? (
            <span className="text-3xl font-bold">&times;</span>
          ) : (
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE SLIDE-IN MENU - DOES NOT show "Aye Account" */}
      <div
        className={`md:hidden fixed top-0 left-0 h-screen w-60 ${BACKGROUND_COLOR} shadow-xl p-5 transform transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Add top spacing so it doesn’t overlap behind top bar */}
        <div className="mt-20 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                link.onClick();
                setOpen(false);
              }}
              className={`${BUTTON_BOX} ${LINK_FONT} text-sm`}
              style={{ backgroundColor: "#f97c7c", color: "white" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#e86565")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#f97c7c")
              }
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP SIDEBAR - shows the title */}
      <nav
        className={`hidden md:flex fixed left-0 top-0 h-screen w-48 ${BACKGROUND_COLOR} shadow-xl p-5 flex-col items-start z-50 ${TEXT_COLOR}`}
      >
        <div className={`text-2xl font-bold select-none mb-8 ${LOGO_FONT}`}>
          Aye Account
        </div>

        <div className="flex flex-col gap-4 w-full">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.onClick}
              className={`${BUTTON_BOX} ${LINK_FONT} text-sm`}
              style={{ backgroundColor: "#f97c7c", color: "white" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#e86565")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#f97c7c")
              }
            >
              {link.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
