import React, { useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";

const Navbar = () => {
  const user = false;
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="bg-gray-900 w-full fixed top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 md:px-0">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-400/30 shadow-lg">
              <GraduationCap className="w-7 h-7 text-indigo-400" />
            </div>

            <h1 className="text-gray-100 text-2xl font-semibold tracking-wide">
              <span className="font-bold text-white">study</span>
              <span className="text-indigo-400">in</span>
              <span className="font-bold text-white">india</span>
              <span>.</span>
              <span className="text-green-400/80 text-xl">online</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-10 text-gray-300 text-lg font-semibold">
            <ul className="flex gap-8">
              <li className="cursor-pointer hover:text-white">Home</li>
              <li className="cursor-pointer hover:text-white">Courses</li>
            </ul>

            {!user ? (
              <div className="flex gap-3 ml-6">
                <Button className="bg-blue-500 hover:bg-blue-600 px-6 text-white">
                  Login
                </Button>
                <Button className="bg-gray-700 hover:bg-gray-800 px-6 text-gray-200">
                  Signup
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-5 ml-6">
                <Avatar className="cursor-pointer">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>VN</AvatarFallback>
                </Avatar>
                <Button className="px-6 bg-blue-500 hover:bg-blue-600">
                  Logout
                </Button>
              </div>
            )}
          </nav>

          {/* Mobile Hamburger Icon */}
          <button
            className="md:hidden text-gray-200"
            onClick={() => setOpen(true)}
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      {/* BACKDROP */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      ></div>

      {/* MOBILE SIDE MENU */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-gray-900 shadow-xl z-50 p-6 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        
        {/* Close Button */}
        <button className="text-gray-300 mb-6" onClick={() => setOpen(false)}>
          <X className="w-7 h-7" />
        </button>

        {/* Menu Items */}
        <nav className="flex flex-col gap-6 text-gray-200 text-lg font-medium">
          <span className="hover:text-white cursor-pointer">Home</span>
          <span className="hover:text-white cursor-pointer">Courses</span>

          {!user ? (
            <div className="flex flex-col gap-4 mt-4">
              <Button className="bg-blue-500 hover:bg-blue-600 w-full">
                Login
              </Button>
              <Button className="bg-gray-700 hover:bg-gray-800 w-full">
                Signup
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4 mt-4">
              <Avatar className="cursor-pointer">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>VN</AvatarFallback>
              </Avatar>
              <Button className="bg-blue-500 hover:bg-blue-600 w-full">
                Logout
              </Button>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
