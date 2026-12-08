import PageLayout, { LayoutSection } from "../components/PageLayout";

function Profile() {
  return (
    <PageLayout
      title={
        <span className="text-[#243B8F]">My Profile</span>
      }
      subtitle="Your personal sugar-free journey."
    >
      <LayoutSection label="Profile & Total XP" badgeVariant="creamSoda" variant="blueberry" />
      <LayoutSection label="Statistics" badgeVariant="creamSoda" variant="blueberry" />
      <LayoutSection label="Current goal" badgeVariant="creamSoda" variant="blueberry" />
    </PageLayout>
  );
}

export default Profile;