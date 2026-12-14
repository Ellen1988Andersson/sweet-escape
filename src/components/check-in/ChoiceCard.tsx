interface ChoiceCardProps {
	imageSrc: string;
	imageAlt: string;
	label: string;
	selected: boolean;
	onClick: () => void;
}

function ChoiceCard({
	imageSrc,
	imageAlt,
	label,
	selected,
	onClick,
}: ChoiceCardProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-pressed={selected}
			className={`flex cursor-pointer flex-col items-center justify-between gap-2.5 rounded-3xl border-2 border-b-[5px] border-(--color-primary-dark) p-3.5 text-center transition-all active:translate-y-0.5 active:border-b-2 ${
				selected
					? "bg-(--color-selection) text-(--color-selection-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.65),0_6px_14px_var(--color-shadow)]"
					: "bg-white text-(--color-primary) shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_4px_10px_var(--color-shadow)] hover:bg-(--color-primary) hover:text-white"
			}`}
		>
			<img
				src={imageSrc}
				alt={imageAlt}
				className="h-20 w-20 object-contain"
			/>
			<span className="text-sm font-extrabold leading-snug">{label}</span>
		</button>
	);
}

export default ChoiceCard;