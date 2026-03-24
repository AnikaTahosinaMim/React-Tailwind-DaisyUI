import React, { useState } from "react";
import Nav from "./Nav";
import { Menu, MenuIcon, X } from "lucide-react";
// import link from "daisyui/components/link";
const navData = [
  {
    id: 1,
    name: "Home",
    path: "/",
    url: "https://example.com/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
    url: "https://example.com/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
    url: "https://example.com/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
    url: "https://example.com/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
    url: "https://example.com/contact",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="flex justify-between my-5 mx-5">
      <span className="flex gap-4" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <MenuIcon className="md:hidden"></MenuIcon>
        )}
        <ul
          className={`md:hidden absolute ${open ? "top-4" : "-top-40"} bg-amber-500 ml-5 duration-1000`}
        >
          {navData.map((rout) => (
            <Nav rout={rout}></Nav>
          ))}
        </ul>

        <h3>My Navbar</h3>
      </span>

      <ul className="flex gap-8">
        {navData.map((rout) => (
          <Nav rout={rout}></Nav>
        ))}
      </ul>

      <button>click</button>
    </nav>
  );
};

export default Navbar;
