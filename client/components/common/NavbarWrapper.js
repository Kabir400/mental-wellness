"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

// Pages where the navbar should NOT appear
const AUTH_PATHS = ["/login", "/signup"];

export default function NavbarWrapper() {
  const pathname = usePathname();
  if (AUTH_PATHS.includes(pathname)) return null;
  return <Navbar />;
}
