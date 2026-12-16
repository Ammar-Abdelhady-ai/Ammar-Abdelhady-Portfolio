import { useState } from "react";
import { FaBars, FaGithub, FaLinkedin, FaTimes } from "react-icons/fa";
import { profile } from "../data/portfolio";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#tech", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: profile.github, label: "GitHub", icon: FaGithub },
  { href: profile.linkedin, label: "LinkedIn", icon: FaLinkedin },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const MenuIcon = open ? FaTimes : FaBars;

  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper">
      <nav
        aria-label="Primary"
        className="relative mx-auto flex w-full max-w-container items-center justify-between gap-6 px-5 py-3.5 md:px-8"
      >
        <a
          href="#home"
          onClick={close}
          className="whitespace-nowrap text-[18px] font-medium text-ink transition-colors duration-150 hover:text-accent"
        >
          {profile.name}
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-[15px] font-medium text-muted transition-colors duration-150 hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-4 border-l border-rule pl-6">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center text-[18px] text-muted transition-colors duration-150 hover:text-ink"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-12 items-center justify-center rounded-control bg-accent px-5 text-[15px] font-medium text-accent-ink transition-colors duration-150 hover:bg-ink"
          >
            Email me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-rule bg-paper-2 text-ink transition-colors duration-150 hover:border-rule-2 lg:hidden"
        >
          <MenuIcon aria-hidden="true" className="text-[18px]" />
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-full border-b border-rule bg-paper-2 lg:hidden">
            <div className="mx-auto flex w-full max-w-container flex-col gap-5 px-5 py-6 md:px-8">
              <ul className="flex flex-col gap-3">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={close}
                      className="block py-1 text-[16px] font-medium text-muted transition-colors duration-150 hover:text-ink"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 border-t border-rule pt-5">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={close}
                  className="inline-flex h-12 items-center justify-center rounded-control bg-accent px-5 text-[15px] font-medium text-accent-ink transition-colors duration-150 hover:bg-ink"
                >
                  Email me
                </a>
                <ul className="flex items-center gap-4">
                  {socialLinks.map(({ href, label, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        onClick={close}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-rule bg-paper text-[18px] text-ink-2 transition-colors duration-150 hover:border-rule-2 hover:text-ink"
                      >
                        <Icon aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
