import useTheme from "../hooks/useTheme";

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const isEmerald = theme === "emerald";

  const handleToggle = () => {
    setTheme(isEmerald ? "violet" : "emerald");
  };

  return (
    <header className="mx-auto flex max-w-md items-center justify-end px-5 pt-5 md:max-w-2xl">
      <button
        type="button"
        role="switch"
        aria-checked={isEmerald}
        aria-label={`Switch to ${isEmerald ? "Violet" : "Emerald"} theme`}
        onClick={handleToggle}
        className="flex h-9 w-19 shrink-0 cursor-pointer items-center justify-end rounded-full bg-(--color-switch-track) p-1 shadow-md transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus)"
      >
        <span
          className={`h-7 w-7 rounded-full bg-(--color-switch-knob) shadow-sm transition-transform duration-300 ${
            isEmerald ? "translate-x-0" : "-translate-x-9"
          }`}
        />
      </button>
    </header>
  );
}

export default ThemeSwitcher;