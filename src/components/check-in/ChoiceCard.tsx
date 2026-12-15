import AppIcon from "../AppIcon";

interface ChoiceCardProps {
	imageSrc?: string;
	imageAlt?: string;
	label: string;
	selected: boolean;
	onClick: () => void;
}

function ChoiceCard({
	imageSrc,
	imageAlt = "",
	label,
	selected,
	onClick,
}: ChoiceCardProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-pressed={selected}
			className={`relative flex cursor-pointer flex-col items-center justify-between gap-2.5 rounded-3xl border-2 border-b-[5px] p-3.5 text-center transition-all active:translate-y-0.5 active:border-b-2 ${
				selected
					? "border-(--color-badge) bg-(--color-primary) text-(--color-badge) ring-2 ring-(--color-badge)/60 shadow-(--color-shadow)"
					: "border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-(--color-shadow) hover:border-(--color-badge) hover:bg-(--color-primary) hover:text-(--color-badge)"
			}`}
		>
			{selected && (
				<AppIcon
					icon="material-symbols:check-rounded"
					size={22}
					className="absolute top-2.5 right-2.5 text-(--color-badge)! drop-shadow-none!"
				/>
			)}

			{imageSrc && (
				<img
					src={imageSrc}
					alt={imageAlt}
					className="h-20 w-20 object-contain"
				/>
			)}
			<span className="text-sm font-extrabold leading-snug">{label}</span>
		</button>
	);
}

export default ChoiceCard;