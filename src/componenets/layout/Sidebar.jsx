
import React from "react";
import {
  House,
  Film,
  CloudUpload,
  CirclePlay,
  ChartNoAxesColumnIncreasing,
  Settings,
  Rocket,
  ChevronRight,
} from "lucide-react";

import MainLogo from "../../../public/MainLogo.png";
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const navlinks = [
    { name: "Dashboard", icon: House, path: "/" },
    { name: "Video Library", icon: Film, path: "/videos" },
    { name: "Upload Video", icon: CloudUpload, path: "/upload-video" },
    { name: "Video Player", icon: CirclePlay, path: "/video-player" },
    { name: "Analytics", icon: ChartNoAxesColumnIncreasing, path: "/analytics" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <aside className="fixed hidden md:flex left-0 top-0 z-40 h-dvh w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6">

      {/* Logo */}
      <div className="mb-10 px-1">
        <img
          className="h-12 w-auto cursor-pointer object-contain"
          onClick={() => navigate("/")}
          src={MainLogo}
          alt="LiveScale"
        />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navlinks.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-2xl px-3 py-2.5 font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-100 to-indigo-100 font-bold text-blue-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={22}
                    strokeWidth={2.3}
                    className={isActive ? "text-blue-600" : "text-slate-900"}
                  />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Upgrade Card */}
      <div className="mt-auto flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-100 p-3 text-blue-800 transition-colors hover:from-indigo-100 hover:to-violet-200">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center">
          <Rocket
            size={32}
            strokeWidth={2}
            fill="#60A5FA"
            className="-rotate-45 text-blue-600"
          />
        </div>

        <div className="flex-1">
          <p className="font-bold">Upgrade to Pro</p>
          <p className="text-xs text-slate-600">
            Unlock more features
          </p>
        </div>

        <ChevronRight size={22} />
      </div>

    </aside>
  );
}

export default Sidebar;
