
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

  return (
    <nav className="bg-white text-black flex justify-between h-[60px] items-center px-4 sm:px-6 w-full">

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

      <div className="flex gap-4 items-center justify-center">
        <Menu className="sm:hidden"/>
        <img src={MainLogo} alt="" className="object-cover h-15 sm:hidden w-15"/>
      </div>



      {/* Actions */}
      <div className="flex gap-5 items-center">

        <button className="relative group" onClick={() => setShowNotifications(true)}>
  <Bell size={25} className="text-slate-500" />

  <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2
    whitespace-nowrap rounded-md bg-slate-900 px-2 py-1
    text-xs text-white opacity-0 invisible
    group-hover:opacity-100 group-hover:visible
    transition-all duration-200">
    Notifications
  </span>
</button>
        {ShowNotifications && (
          <NotificationsModal onClose={() => setShowNotifications(false)}/>
        )}
        <button aria-label="Profile" onClick={() => navigate("/profile")} className="group relative">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1S23IF5W13_vrDS9blmIsRMcz3NoHvvBkHo6_TuW806ohURQwl2K_OZgN&s=10"
            alt="Profile"
            className="rounded-full w-8 h-8 object-cover cursor-pointer"
          />
          <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2
    whitespace-nowrap rounded-md bg-slate-900 px-2 py-1
    text-xs text-white opacity-0 invisible
    group-hover:opacity-100 group-hover:visible
    transition-all duration-200">Profile</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
