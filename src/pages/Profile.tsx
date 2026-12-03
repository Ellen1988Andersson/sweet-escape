import PageLayout, { LayoutSection } from "../components/PageLayout";

function Profile() {
  return (
    <PageLayout
      title={
        <>
          My <span className="text-[#B85414]">Profile</span>
        </>
      }
      subtitle="Your personal sugar-free journey."
    >
      <LayoutSection label="Profile & Total XP" badgeVariant="gold" variant="dark" />
      <LayoutSection label="Statistics" badgeVariant="amber" variant="sand" />
      <LayoutSection label="Current goal" badgeVariant="dark" variant="teal" />
    </PageLayout>
  );
}

export default Profile;