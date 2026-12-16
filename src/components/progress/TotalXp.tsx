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
				<p className="text-4xl font-black text-(--color-bg-light)">
					{totalXp} XP
				</p>
			</div>
		</LayoutSection>
	);
}

export default TotalXp;