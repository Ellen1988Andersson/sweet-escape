import PageLayout, { LayoutSection } from "../components/PageLayout";

function Profile() {
  return (
    <PageLayout
      title={
        <>
          My <span className="text-[#DF813D]">Profile</span>
        </>
      }
      subtitle="Your personal sugar-free journey."
    >
      <LayoutSection label="Profile & Total XP" badgeVariant="terracotta" variant="butter" />
      <LayoutSection label="Statistics" badgeVariant="terracotta" variant="butter" />
      <LayoutSection label="Current goal" badgeVariant="terracotta" variant="butter" />
    </PageLayout>
  );
}

export default Profile;