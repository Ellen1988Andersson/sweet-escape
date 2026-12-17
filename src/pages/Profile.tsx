import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import ProfileOverview from "../components/profile/ProfileOverview";
import ProfileStatistics from "../components/profile/ProfileStatistics";
import ProfileCurrentGoal from "../components/profile/ProfileCurrentGoal";
import ProfileNoActiveGoal from "../components/profile/ProfileNoActiveGoal";
import ChangeGoalModal from "../components/profile/ChangeGoalModal";
import ResetProgressModal from "../components/profile/ResetProgressModal";
import { useProgress } from "../hooks/useProgress";
import { calculateJourneyProgress } from "../utils/progress";
import { formatDisplayDate } from "../utils/date";

function getXpLevel(totalXp: number): { level: number; title: string } {
  if (totalXp >= 500) return { level: 5, title: "Sugar-Free Legend" };
  if (totalXp >= 250) return { level: 4, title: "Habit Master" };
  if (totalXp >= 100) return { level: 3, title: "Steady Escaper" };
  if (totalXp >= 30) return { level: 2, title: "Momentum Builder" };
  return { level: 1, title: "Fresh Starter" };
}

function Profile() {
  const navigate = useNavigate();

  const {
    progress,
    currentStreakDays,
    effectiveBestStreak,
    showToast,
    updateProfileName,
    updateGoalDuration,
    breakActiveGoal,
    resetProgress,
  } = useProgress();

  const [nameInput, setNameInput] = useState<string>(
    progress.profileName ?? "",
  );
  const [prevProfileName, setPrevProfileName] = useState<string | undefined>(
    progress.profileName,
  );
  const [nameError, setNameError] = useState<string | null>(null);
  const [showChangeGoalModal, setShowChangeGoalModal] = useState(false);
  const [selectedTargetDays, setSelectedTargetDays] = useState<number>(30);
  const [confirmingEndGoal, setConfirmingEndGoal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  if (progress.profileName !== prevProfileName) {
    setPrevProfileName(progress.profileName);
    setNameInput(progress.profileName ?? "");
  }

  const activeGoal = progress.activeGoal;
  const trimmedInput = nameInput.trim();
  const currentSavedName = (progress.profileName ?? "").trim();
  const hasNameChanged = trimmedInput !== currentSavedName;

  const completedGoalsCount = progress.pastGoals.filter(
    (goal) => goal.status === "completed",
  ).length;
  const totalCheckInsCount = progress.checkIns.length;

  const xpRank = getXpLevel(progress.totalXp);

  const activeJourney = activeGoal
    ? calculateJourneyProgress(activeGoal.startDate, activeGoal.targetDays)
    : null;

  function handleOpenChangeGoalModal() {
    if (!activeGoal) return;
    setSelectedTargetDays(activeGoal.targetDays);
    setConfirmingEndGoal(false);
    setShowChangeGoalModal(true);
  }

  function handleSaveGoalLength() {
    if (!activeGoal || !activeJourney) return;
    if (selectedTargetDays === activeGoal.targetDays) {
      setShowChangeGoalModal(false);
      return;
    }

    const willCompleteImmediately =
      selectedTargetDays <= activeJourney.completedDays;

    if (!updateGoalDuration(selectedTargetDays)) {
      return;
    }

    showToast(
      willCompleteImmediately
        ? `${selectedTargetDays}-day goal completed!`
        : `Goal updated to ${selectedTargetDays} days!`,
    );

    setShowChangeGoalModal(false);
    setConfirmingEndGoal(false);
  }

  function handleSaveName(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (trimmedInput.length === 0) {
      setNameError("Please enter a name.");
      return;
    }

    if (updateProfileName(trimmedInput)) {
      setNameError(null);
      showToast("Name updated!");
    }
  }

  function handleConfirmEndGoal() {
    if (!breakActiveGoal()) {
      return;
    }

    showToast("Goal ended · streak saved");
    setShowChangeGoalModal(false);
    setConfirmingEndGoal(false);
  }

  function handleConfirmResetAll() {
    if (!resetProgress()) {
      return;
    }

    setShowResetModal(false);
    setNameError(null);
    navigate("/");
  }

  return (
    <PageLayout title="My Profile">
      <ProfileOverview
        level={xpRank.level}
        levelTitle={xpRank.title}
        totalXp={progress.totalXp}
        nameInput={nameInput}
        nameError={nameError}
        hasNameChanged={hasNameChanged}
        trimmedInput={trimmedInput}
        onNameChange={(value) => {
          setNameInput(value);
          if (nameError) setNameError(null);
        }}
        onSaveName={handleSaveName}
      />

      <ProfileStatistics
        effectiveBestStreak={effectiveBestStreak}
        currentStreakDays={currentStreakDays}
        totalCheckInsCount={totalCheckInsCount}
        completedGoalsCount={completedGoalsCount}
      />

      <LayoutSection label="Current goal">
        {activeGoal && activeJourney ? (
          <ProfileCurrentGoal
            targetDays={activeGoal.targetDays}
            formattedStartDate={formatDisplayDate(activeGoal.startDate)}
            completedDays={activeJourney.completedDays}
            goalDays={activeJourney.goalDays}
            onChangeGoal={handleOpenChangeGoalModal}
          />
        ) : (
          <ProfileNoActiveGoal />
        )}

        <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-(--color-bg-light)/20 pt-4">
          <p className="text-xs text-(--color-bg-light)">
            Want to clear all saved data on this device?
          </p>
          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="cursor-pointer text-xs font-extrabold text-(--color-bg-light) underline underline-offset-4 hover:text-(--color-bg-light)/80 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus)"
          >
            Reset all progress
          </button>
        </div>
      </LayoutSection>

      {showChangeGoalModal && activeGoal && activeJourney && (
        <ChangeGoalModal
          confirmingEndGoal={confirmingEndGoal}
          selectedTargetDays={selectedTargetDays}
          currentTargetDays={activeGoal.targetDays}
          completedDays={activeJourney.completedDays}
          onSelectTargetDays={setSelectedTargetDays}
          onClose={() => setShowChangeGoalModal(false)}
          onSaveGoalLength={handleSaveGoalLength}
          onStartConfirmEndGoal={() => setConfirmingEndGoal(true)}
          onCancelConfirmEndGoal={() => setConfirmingEndGoal(false)}
          onConfirmEndGoal={handleConfirmEndGoal}
        />
      )}

      {showResetModal && (
        <ResetProgressModal
          onClose={() => setShowResetModal(false)}
          onConfirm={handleConfirmResetAll}
        />
      )}
    </PageLayout>
  );
}

export default Profile;