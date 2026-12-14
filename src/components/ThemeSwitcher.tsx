import useTheme from "../hooks/useTheme";
import type { Theme } from "../context/ThemeContext";
import AppIcon from "./AppIcon";

const THEME_OPTIONS: {
	value: Theme;
	label: string;
	colorClass: string;
	checkColorClass: string;
}[] = [
	{
		value: "emerald",
		label: "Choose Emerald theme",
		colorClass: "bg-[#064E3B]",
		checkColorClass: "text-[#F8E7C9]!",
	},
	{
		value: "violet",
		label: "Choose Violet theme",
		colorClass: "bg-[#FF4696]",
		checkColorClass: "text-[#1E1033]!",
	},
];

function ThemeSwitcher() {
	const { theme, setTheme } = useTheme();

	return (
		<header className="mx-auto flex max-w-md items-center justify-end gap-3 px-5 pt-5 md:max-w-2xl">
			<span className="text-xs font-bold tracking-wide text-(--app-text)">
				Choose theme
			</span>

			{THEME_OPTIONS.map((option) => {
				const isSelected = theme === option.value;

				return (
					<button
						key={option.value}
						type="button"
						onClick={() => setTheme(option.value)}
						aria-label={option.label}
						aria-pressed={isSelected}
						className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${option.colorClass} shadow-md transition-transform hover:scale-110`}
					>
						{isSelected && (
							<AppIcon
								icon="fa6-solid:check"
								size={14}
								className={`${option.checkColorClass} drop-shadow-none!`}
							/>
						)}
					</button>
				);
			})}
		</header>
	);
}

export default ThemeSwitcher;