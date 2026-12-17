import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";

interface WeeklyInsightsProps {
  mostCommonMood: string;
  mostCommonMoodImage?: string;
  hasMoodData: boolean;
  mostCommonCravings: string;
  mostCommonCravingImage?: string;
  hasCravingData: boolean;
}

interface InsightCardProps {
  imageSrc?: string;
  imageAlt?: string;
  fallbackIcon: string;
  value: string;
  label: string;
  hasData: boolean;
}

function InsightCard({
  imageSrc,
  imageAlt,
  fallbackIcon,
  value,
  label,
  hasData,
}: InsightCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) px-3 py-4 text-center text-(--color-text-dark) shadow-(--color-shadow)">
      <div className="flex h-14 w-14 items-center justify-center">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt ?? label}
            className="h-14 w-14 object-contain"
          />
        ) : (
          <AppIcon icon={fallbackIcon} size={34} />
        )}
      </div>

      {hasData ? (
        <>
          <p className="mt-2 text-lg font-black text-(--color-text-dark)">
            {value}
          </p>
          <p className="mt-0.5 text-xs font-bold text-(--color-text-dark)">
            {label}
          </p>
        </>
      ) : (
        <p className="mt-2 text-xs font-bold text-(--color-text-dark)">
          None logged yet
        </p>
      )}
    </div>
  );
}

function WeeklyInsights({
  mostCommonMood,
  mostCommonMoodImage,
  hasMoodData,
  mostCommonCravings,
  mostCommonCravingImage,
  hasCravingData,
}: WeeklyInsightsProps) {
  return (
    <LayoutSection label="Weekly insights">
      <h2 className="text-lg font-black text-(--color-bg-light)">
        How you&apos;ve been feeling
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <InsightCard
          imageSrc={mostCommonMoodImage}
          imageAlt={`Sugar looking ${mostCommonMood.toLowerCase()}`}
          fallbackIcon="fa6-solid:minus"
          value={mostCommonMood}
          label="Most common mood"
          hasData={hasMoodData}
        />

        <InsightCard
          imageSrc={mostCommonCravingImage}
          imageAlt={`Sugar for ${mostCommonCravings.toLowerCase()} cravings`}
          fallbackIcon="fa6-solid:minus"
          value={mostCommonCravings}
          label="Most common craving"
          hasData={hasCravingData}
        />
      </div>
    </LayoutSection>
  );
}

export default WeeklyInsights;