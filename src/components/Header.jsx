import { useLocation, useNavigate } from "react-router-dom";
import React from "react";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  function pathMatchRoute(route) {
    const currentPath =
      location.pathname.toLowerCase() === "/home"
        ? "/"
        : location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const targetPath = route.toLowerCase().replace(/\/+$/, "") || "/";

    return currentPath === targetPath;
  }

  return (
    <div className="bg-white border-b shadow-sm sticky top-0 z-50">
      <header className="flex justify-between items-center max-w-6xl mx-auto">
        <div>
          <img
            src="https://static.rdc.moveaws.com/rdc-ui/logos/logo-brand.svg"
            alt="logo"
            className="h-5 cursor-pointer"
            onClick={()=>navigate("/")}
          />
        </div>
        <div>
          <ul className="flex space-x-10">
            <li
              className={`cursor-pointer border-b-2 border-b-transparent px-3 py-3 text-sm font-semibold text-gray-400 ${
                pathMatchRoute("/") ? "border-b-red-500 text-black" : ""
              }`}
              onClick={()=>navigate("/")}
            >
              Home
            </li>
            <li
              className={`cursor-pointer border-b-2 border-b-transparent px-3 py-3 text-sm font-semibold text-gray-400 ${
                pathMatchRoute("/about") ? "border-b-red-500 text-black" : ""
              }`}
              onClick={()=>navigate("/about")}
            >
              About
            </li>
            <li
              className={`cursor-pointer border-b-2 border-b-transparent px-3 py-3 text-sm font-semibold text-gray-400 ${
                pathMatchRoute("/services") ? "border-b-red-500 text-black" : ""
              }`}
              onClick={()=>navigate("/services")}
            >
              Services
            </li>
            <li
              className={`cursor-pointer border-b-2 border-b-transparent px-3 py-3 text-sm font-semibold text-gray-400 ${
                pathMatchRoute("/offers") ? "border-b-red-500 text-black" : ""
              }`}
              onClick={()=>navigate("/offers")}
            >
              Offers
            </li>
            <li
              className={`cursor-pointer border-b-2 border-b-transparent px-3 py-3 text-sm font-semibold text-gray-400 ${
                pathMatchRoute("/sign-in") ? "border-b-red-500 text-black" : ""
              }`}
              onClick={()=>navigate("/sign-in")}
            >
              Sign in
            </li>
          </ul>
        </div>
        </header>
    </div>
  );
}
