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
    <LayoutSection label="Profile & Total XP">
      <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) p-4 text-(--color-text-dark) shadow-(--color-shadow)">
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-(--color-text-dark)">
            Level {level} · {levelTitle}
          </p>
          <p className="mt-1 text-3xl font-black leading-none">{totalXp} XP</p>
        </div>

        <AppIcon icon="solar:stars-bold" size={40} strongShadow />
      </div>

      <form onSubmit={onSaveName} className="mt-5 space-y-2.5">
        <label
          htmlFor="profile-display-name"
          className="block text-sm font-bold text-(--color-bg-light)"
        >
          Name
        </label>

        <input
          id="profile-display-name"
          type="text"
          value={nameInput}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="What's your name?"
          maxLength={40}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "profile-name-err" : undefined}
          className="w-full cursor-text rounded-xl border-2 border-(--color-border-dark) bg-(--color-bg-light) px-3.5 py-2.5 text-sm font-semibold text-(--color-text-dark) shadow-[inset_0_2px_4px_var(--color-shadow)] placeholder:font-normal placeholder:text-(--color-text-dark)/80 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus)"
        />

        {nameError && (
          <p
            id="profile-name-err"
            role="alert"
            className="text-xs font-bold text-(--color-bg-light)"
          >
            {nameError}
          </p>
        )}

        <div className="flex justify-end pt-1">
          <Button
            type="submit"
            variant="secondary"
            disabled={!hasNameChanged || !trimmedInput}
          >
            SAVE NAME
          </Button>
        </div>
      </form>
    </LayoutSection>
  );
}

export default ProfileOverview;