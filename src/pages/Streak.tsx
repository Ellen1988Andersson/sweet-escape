import PageLayout, { LayoutSection } from "../components/PageLayout";

function Streak() {
  return (
    <PageLayout
      title={
        <>
          My <span className="text-[#DF813D]">Streak</span>
        </>
      }
      subtitle="Keep your streak alive and see your history."
    >
      <LayoutSection label="Current streak" badgeVariant="butter" variant="terracotta" />
      <LayoutSection label="Best streak" badgeVariant="butter" variant="terracotta" />
      <LayoutSection label="Previous streaks" badgeVariant="butter" variant="terracotta" />
    </PageLayout>
  );
}

export default Streak;