import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import AppIcon from "../components/AppIcon";

const navItems = [
  {
    to: "/",
    label: "Home",
    icon: "solar:home-2-linear",
    activeIcon: "solar:home-2-bold",
  },
  {
    to: "/progress",
    label: "Progress",
    icon: "solar:chart-2-linear",
    activeIcon: "solar:chart-2-bold",
  },
  {
    to: "/streak",
    label: "Streak",
    icon: "solar:fire-linear",
    activeIcon: "solar:fire-bold",
  },
  {
    to: "/profile",
    label: "Profile",
    icon: "solar:user-rounded-linear",
    activeIcon: "solar:user-rounded-bold",
  },
];

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  `group relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-full py-2 text-[11px] font-extrabold tracking-wide transition-colors duration-200 ` +
  `focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus) sm:flex-row sm:gap-2 sm:py-2.5 sm:text-xs md:text-sm ` +
  (isActive
    ? "text-(--color-text-dark)"
    : "text-(--color-bg-light) hover:bg-(--color-bg-light)/15 hover:text-(--color-bg-light)");

function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-(--color-bg-muted) bg-linear-to-b from-(--color-bg-dark) to-(--color-border-dark) px-4 py-2 shadow-[0_-4px_14px_var(--color-shadow)] md:py-2.5"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-1.5 md:max-w-lg md:gap-2">
        {navItems.map(({ to, label, icon, activeIcon }) => (
          <NavLink key={to} to={to} className={getLinkClass}>
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border-2 border-b-[3px] border-(--color-border-dark) bg-(--color-bg-light) shadow-(--color-shadow)"
                  />
                )}
                <AppIcon
                  icon={isActive ? activeIcon : icon}
                  size={20}
                  className={`relative z-10 drop-shadow-none! ${
                    isActive
                      ? "text-(--color-text-dark)!"
                      : "text-(--color-icon)!"
                  }`}
                />
                <span className="relative z-10">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;