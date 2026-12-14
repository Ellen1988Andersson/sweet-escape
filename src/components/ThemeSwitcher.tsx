import useTheme from "../hooks/useTheme";
import type { Theme } from "../context/ThemeContext";

const THEME_OPTIONS: { value: Theme; label: string; colorClass: string }[] = [
	{
		value: "emerald",
		label: "Choose Emerald theme",
		colorClass: "bg-[#064E3B]",
	},
	{
		value: "violet",
		label: "Choose Violet theme",
		colorClass: "bg-[#FF4696]",
	},
];

function ThemeSwitcher() {
	const { theme, setTheme } = useTheme();

	return (
		<header className="mx-auto flex max-w-md items-center justify-end gap-3 px-5 pt-5 md:max-w-2xl">
			<span className="text-xs font-bold tracking-wide">Choose theme</span>

			{THEME_OPTIONS.map((option) => {
				const isSelected = theme === option.value;

				return (
					<button
						key={option.value}
						type="button"
						onClick={() => setTheme(option.value)}
						aria-label={option.label}
						aria-pressed={isSelected}
						className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white ${option.colorClass} shadow-md transition-transform hover:scale-110`}
					>
						{isSelected && (
							<span className="text-sm font-black text-white">✓</span>
						)}
					</button>
				);
			})}
		</header>
	);
}

export default ThemeSwitcher;