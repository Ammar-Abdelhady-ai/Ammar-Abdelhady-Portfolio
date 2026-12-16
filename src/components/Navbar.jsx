import { useState } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { profile } from "../data/portfolio";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#tech", label: "Tech" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  {
    href: profile.github,
    label: "GitHub",
    icon: BsGithub,
    hoverColor: "hover:text-orange-500",
  },
  {
    href: profile.linkedin,
    label: "LinkedIn",
    icon: BsLinkedin,
    hoverColor: "hover:text-blue-500",
  },
];

const linkClass =
  "cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100";

const SocialList = ({ className }) => (
  <ul className={className}>
    {socialLinks.map(({ href, label, icon: Icon, hoverColor }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`block text-xl opacity-70 transition-all duration-300 hover:opacity-100 ${hoverColor}`}
        >
          <Icon />
        </a>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const MenuIcon = open ? BiX : BiMenu;

  return (
    <nav className="fixed top-0 z-10 flex w-full items-center justify-between border-b border-b-gray-700 bg-black/70 px-6 py-6 text-white backdrop-blur-md lg:justify-evenly lg:px-16">
      <a
        href="#home"
        className="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text whitespace-nowrap text-2xl font-semibold text-transparent opacity-80 transition-all duration-300 hover:opacity-100 md:text-3xl"
      >
        {profile.name}
      </a>

      <ul className="hidden gap-10 lg:flex">
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className={linkClass}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <SocialList className="hidden gap-5 lg:flex" />

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="lg:hidden"
      >
        <MenuIcon className="text-4xl" />
      </button>

      {open && (
        <div className="fixed right-0 top-full flex h-screen w-1/2 flex-col items-start justify-start gap-10 border-l border-gray-800 bg-black/90 p-12 lg:hidden">
          <ul className="flex flex-col gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={close} className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <SocialList className="flex flex-wrap gap-5" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
