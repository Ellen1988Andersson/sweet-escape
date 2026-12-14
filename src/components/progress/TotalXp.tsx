import { LayoutSection } from "../PageLayout";

interface TotalXpProps {
	totalXp: number;
}

function TotalXp({ totalXp }: TotalXpProps) {
	return (
		<LayoutSection
			label="Total XP"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			<div>
				<p className="text-4xl font-black text-(--color-badge)">
					{totalXp} XP
				</p>
				<p className="mt-2 text-sm text-(--color-badge)/80">
					Earn 10 XP for every daily check-in.
				</p>
			</div>
		</LayoutSection>
	);
}

export default TotalXp;