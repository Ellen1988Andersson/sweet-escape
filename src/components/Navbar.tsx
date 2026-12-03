import { NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "motion/react";

const navItems = [
  { to: "/", label: "Home", icon: "solar:home-2-linear", activeIcon: "solar:home-2-bold" },
  { to: "/progress", label: "Progress", icon: "solar:chart-2-linear", activeIcon: "solar:chart-2-bold" },
  { to: "/streak", label: "Streak", icon: "solar:fire-linear", activeIcon: "solar:fire-bold" },
  { to: "/profile", label: "Profile", icon: "solar:user-rounded-linear", activeIcon: "solar:user-rounded-bold" },
];

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  `group relative flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-[11px] font-extrabold tracking-wide transition-colors duration-200 ` +
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A261] sm:flex-row sm:gap-2 sm:py-2.5 sm:text-xs md:text-sm ` +
  (isActive
    ? "text-white [text-shadow:0_1.5px_0_#132922]"
    : "text-[#F7F5EF]/75 hover:bg-[#245C48]/70 hover:text-white");

function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-[#2B5E4E] bg-linear-to-b from-[#1E463B] to-[#132E27] px-4 py-2 shadow-[0_-4px_14px_rgba(19,46,39,0.25)] md:py-2.5"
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
                    className="absolute inset-0 rounded-full border-2 border-b-[3px] border-[#112A23] bg-linear-to-b from-[#3B7D66] to-[#235242] shadow-[inset_0_2px_0_rgba(255,255,255,0.3)]"
                  />
                )}
                <Icon
                  icon={isActive ? activeIcon : icon}
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className={`relative z-10 ${isActive ? "text-[#FFB35C]" : ""}`}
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