
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Menu,
  Search,
  Settings,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import MainLogo from "../../../public/MainLogo.png";
import NotificationsModal from "../../pages/NotificationsModal";

function Navbar() {
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const [ShowNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    const handleShortcut = (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const navItems = [
    { name: "Overview", path: "/", end: true },
    { name: "Subscriptions", path: "/subscribers" },
    { name: "Streams", path: "/videos" },
    { name: "Library", path: "/library" },
  ];

  return (
    <nav className="bg-white text-black flex justify-between h-[72px] items-center px-4 sm:px-6 w-full border-b border-slate-200">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <button className="sm:hidden" aria-label="Open menu">
          <Menu size={22} />
        </button>

        <img
          src={MainLogo}
          alt="LiveScale"
          className="h-9 w-auto object-contain"
        />
      </div>

      {/* Search */}
      <div className="relative w-72 lg:w-80 hidden sm:block">
        <Search
          size={19}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <input
          ref={searchRef}
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-lg border border-gray-200 bg-gray-100 py-2 pl-10 pr-20 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border bg-white px-2 py-1 text-xs text-gray-500">
          Ctrl K
        </kbd>
      </div>

      {/* Navigation */}
      <div className="hidden sm:flex items-center gap-5">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `transition-colors ${
                isActive
                  ? "text-blue-500 font-bold"
                  : "font-medium hover:text-blue-500"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      {/* Actions */}
      <div className="hidden sm:flex gap-4 items-center">
        <button
          onClick={() => navigate("/settings")}
          aria-label="Settings"
          className="cursor-pointer"
        >
          <Settings size={21} className="text-slate-500" />
        </button>

        <button aria-label="Notifications" className="cursor-pointer" onClick={() => setShowNotifications(true)}>
          <Bell size={21} className="text-slate-500" />
        </button>
        {ShowNotifications && (
          <NotificationsModal onClose={() => setShowNotifications(false)}/>
        )}
        <button aria-label="Profile" onClick={() => navigate("/profile")}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1S23IF5W13_vrDS9blmIsRMcz3NoHvvBkHo6_TuW806ohURQwl2K_OZgN&s=10"
            alt="Profile"
            className="rounded-full w-8 h-8 object-cover cursor-pointer"
          />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
