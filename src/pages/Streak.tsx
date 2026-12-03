import PageLayout, { LayoutSection } from "../components/PageLayout";

function Streak() {
  return (
    <PageLayout
      title={
        <>
          My <span className="text-[#B85414]">Streak</span>
        </>
      }
      subtitle="Keep your streak alive and see your history."
    >
      <LayoutSection label="Current streak" badgeVariant="gold" variant="dark" />
      <LayoutSection label="Best streak" badgeVariant="amber" variant="sand" />
      <LayoutSection label="Previous streaks" badgeVariant="dark" variant="teal" />
    </PageLayout>
  );
}

export default Streak;