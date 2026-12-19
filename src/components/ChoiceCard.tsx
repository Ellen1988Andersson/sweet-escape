import AppIcon from "./AppIcon";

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
      className={`relative flex h-full w-full cursor-pointer flex-col items-center justify-between gap-2.5 rounded-3xl border-2 border-b-[5px] p-3.5 text-center transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus) ${
        selected
          ? "border-(--color-border-dark) bg-(--color-icon) text-(--color-border-dark) shadow-(--color-shadow)"
          : "border-(--color-border-dark) bg-(--color-bg-light) text-(--color-text-dark) shadow-(--color-shadow) hover:border-(--color-icon)"
      }`}
    >
      {selected && (
        <AppIcon
          icon="material-symbols:check-rounded"
          size={22}
          className="absolute top-2.5 right-2.5 text-(--color-border-dark)! drop-shadow-none!"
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