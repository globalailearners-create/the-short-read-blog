"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { categories, site } from "../lib/posts";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="navInner">
        <Link className="brand" href="/" aria-label="The Short Read home">
          {site.name}
        </Link>
        <button
          className="menuButton"
          type="button"
          aria-expanded={open}
          aria-controls="mainMenu"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav id="mainMenu" className={open ? "navLinks open" : "navLinks"} aria-label="Main">
          {categories.map((category) => {
            const href = "/category/" + category.slug;
            return (
              <Link
                key={category.slug}
                href={href}
                className={pathname === href ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {category.name}
              </Link>
            );
          })}
          <Link href="/about" className={pathname === "/about" ? "active" : ""} onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/#search" onClick={() => setOpen(false)}>
            Search
          </Link>
        </nav>
      </div>
    </header>
  );
}
