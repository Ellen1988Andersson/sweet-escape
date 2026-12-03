import { Link } from "react-router-dom";

type ButtonVariant = "primary" | "secondary" | "danger" | "outline" | "ghost";
type ButtonSize = "default" | "sm" | "icon";

interface ButtonProps {
	ariaLabel?: string;
	children: React.ReactNode;
	className?: string;
	disabled?: boolean;
	onClick?: () => void;
	size?: ButtonSize;
	to?: string;
	type?: "button" | "submit" | "reset";
	variant?: ButtonVariant;
}

// Reusable 3D game-inspired button component supporting both <button> and React Router <Link>
const Button: React.FC<ButtonProps> = ({
	ariaLabel,
	children,
	className = "",
	disabled = false,
	onClick,
	size = "default",
	to,
	type = "button",
	variant = "primary",
}) => {
	const variantStyles: Record<ButtonVariant, string> = {
		primary:
			"bg-linear-to-b from-[#6EF21D] via-[#34C712] to-[#1FA306] text-white uppercase font-black tracking-wider border-2 border-b-[5px] border-[#115E02] shadow-[inset_0_3px_0_rgba(255,255,255,0.6),inset_0_-2px_0_rgba(17,94,2,0.35),0_4px_10px_rgba(17,94,2,0.28)] [text-shadow:0_2px_0_#115E02,-1px_-1px_0_#115E02,1px_-1px_0_#115E02,-1px_1px_0_#115E02,1px_1px_0_#115E02] hover:brightness-105 disabled:opacity-50 disabled:pointer-events-none",
		secondary:
			"bg-linear-to-b from-[#FFE066] via-[#F9B14A] to-[#E68627] text-white uppercase font-black tracking-wider border-2 border-b-[5px] border-[#9E4E0D] shadow-[inset_0_3px_0_rgba(255,255,255,0.65),inset_0_-2px_0_rgba(158,78,13,0.35),0_4px_10px_rgba(158,78,13,0.25)] [text-shadow:0_2px_0_#9E4E0D,-1px_-1px_0_#9E4E0D,1px_-1px_0_#9E4E0D,-1px_1px_0_#9E4E0D,1px_1px_0_#9E4E0D] hover:brightness-105 disabled:opacity-50 disabled:pointer-events-none",
		danger:
			"bg-linear-to-b from-[#FF6B7A] via-[#E8255A] to-[#B81441] text-white uppercase font-black tracking-wider border-2 border-b-[5px] border-[#6E0925] shadow-[inset_0_3px_0_rgba(255,255,255,0.55),inset_0_-2px_0_rgba(110,9,37,0.35),0_4px_10px_rgba(110,9,37,0.25)] [text-shadow:0_2px_0_#6E0925,-1px_-1px_0_#6E0925,1px_-1px_0_#6E0925,-1px_1px_0_#6E0925,1px_1px_0_#6E0925] hover:brightness-105 disabled:opacity-50 disabled:pointer-events-none",
		outline:
			"bg-white text-[#24483D] font-extrabold border-2 border-b-4 border-[#24483D] shadow-[0_3px_8px_rgba(36,72,61,0.12)] hover:bg-[#DCEBE1] disabled:opacity-50 disabled:pointer-events-none",
		ghost:
			"bg-transparent text-[#24483D] font-semibold border border-transparent hover:bg-[#DCEBE1] underline underline-offset-4",
	};

	const sizeStyles: Record<ButtonSize, string> = {
		default: "px-7 py-3.5 text-base",
		sm: "px-5 py-2.5 text-xs",
		icon: "h-11 w-11 p-0",
	};

	const baseStyles = `inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A261] ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

	if (to) {
		return (
			<Link to={to} aria-label={ariaLabel} className={baseStyles}>
				{children}
			</Link>
		);
	}

	return (
		<button
			type={type}
			disabled={disabled}
			onClick={onClick}
			aria-label={ariaLabel}
			className={baseStyles}
		>
			{children}
		</button>
	);
};

export default Button;