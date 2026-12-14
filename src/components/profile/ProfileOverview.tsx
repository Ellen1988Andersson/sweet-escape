import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";
import Button from "../Button";

interface ProfileOverviewProps {
	level: number;
	levelTitle: string;
	totalXp: number;
	nameInput: string;
	nameError: string | null;
	hasNameChanged: boolean;
	trimmedInput: string;
	onNameChange: (value: string) => void;
	onSaveName: (e: React.FormEvent<HTMLFormElement>) => void;
}

function ProfileOverview({
	level,
	levelTitle,
	totalXp,
	nameInput,
	nameError,
	hasNameChanged,
	trimmedInput,
	onNameChange,
	onSaveName,
}: ProfileOverviewProps) {
	return (
		<LayoutSection
			label="Profile & Total XP"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			<div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-4 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
				<div>
					<p className="text-xs font-black uppercase tracking-wider text-(--color-badge-text)/75">
						Level {level} · {levelTitle}
					</p>
					<p className="mt-1 text-3xl font-black leading-none">
						{totalXp} XP
					</p>
				</div>

				<AppIcon icon="solar:stars-bold" size={40} strongShadow />
			</div>

			<form onSubmit={onSaveName} className="mt-5 space-y-2.5">
				<label
					htmlFor="profile-display-name"
					className="block text-sm font-bold text-white"
				>
					Name
				</label>

				<div className="flex flex-col gap-2.5 sm:flex-row">
					<input
						id="profile-display-name"
						type="text"
						value={nameInput}
						onChange={(e) => onNameChange(e.target.value)}
						placeholder="Your name"
						maxLength={40}
						aria-invalid={Boolean(nameError)}
						aria-describedby={nameError ? "profile-name-err" : undefined}
						className="flex-1 rounded-xl border-2 border-(--color-primary-dark) bg-(--color-badge) px-3.5 py-2.5 text-sm font-semibold text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(6,78,59,0.08)] placeholder:font-normal placeholder:text-(--color-badge-text)/60 focus:border-(--color-primary) focus:outline-none"
					/>

					<Button
						type="submit"
						variant="primary"
						disabled={!hasNameChanged || trimmedInput.length === 0}
					>
						SAVE NAME
					</Button>
				</div>

				{nameError && (
					<p
						id="profile-name-err"
						role="alert"
						className="text-xs font-bold text-(--color-badge)"
					>
						{nameError}
					</p>
				)}
			</form>
		</LayoutSection>
	);
}

export default ProfileOverview;