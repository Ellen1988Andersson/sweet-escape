const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MS_PER_MINUTE = 60 * 1000;

export interface JourneyProgress {
	completedDays: number;
	goalDays: number;
	goalPercentage: number;
	dailyPercentage: number;
	hoursLeft: number;
	minutesLeft: number;
	isGoalCompleted: boolean;
}

export interface WeekDayStatus {
	label: string;
	dateKey: string;
	isCompleted: boolean;
	isToday: boolean;
}

/**
 * Calculates both 24-hour cycle progress and overall goal progress
 * based on exact 24h intervals from `startDate`.
 */
export function calculateJourneyProgress(
	startDate: string | number,
	goalDays: number,
	now: number = Date.now(),
): JourneyProgress {
	const startMs = new Date(startDate).getTime();

	if (Number.isNaN(startMs) || goalDays <= 0 || now <= startMs) {
		return {
			completedDays: 0,
			goalDays: Math.max(0, goalDays),
			goalPercentage: 0,
			dailyPercentage: 0,
			hoursLeft: 24,
			minutesLeft: 0,
			isGoalCompleted: false,
		};
	}

	const elapsedMs = now - startMs;
	const rawCompletedDays = Math.floor(elapsedMs / MS_PER_DAY);

	// Goal reached: clamp both progress bars cleanly at 100%
	if (rawCompletedDays >= goalDays) {
		return {
			completedDays: goalDays,
			goalDays,
			goalPercentage: 100,
			dailyPercentage: 100,
			hoursLeft: 0,
			minutesLeft: 0,
			isGoalCompleted: true,
		};
	}

	const completedDays = rawCompletedDays;
	const goalPercentage = Math.min(
		100,
		Math.round((completedDays / goalDays) * 100),
	);

	// Progress within the current 24-hour cycle
	const elapsedInCurrentCycle = elapsedMs % MS_PER_DAY;
	const dailyPercentage = Math.floor(
		(elapsedInCurrentCycle / MS_PER_DAY) * 100,
	);

	const remainingMs = MS_PER_DAY - elapsedInCurrentCycle;
	const totalRemainingMinutes = Math.ceil(remainingMs / MS_PER_MINUTE);
	const hoursLeft = Math.floor(totalRemainingMinutes / 60);
	const minutesLeft = totalRemainingMinutes % 60;

	return {
		completedDays,
		goalDays,
		goalPercentage,
		dailyPercentage,
		hoursLeft,
		minutesLeft,
		isGoalCompleted: false,
	};
}

/**
 * Returns Mon–Sun status for the current week.
 * A calendar day is only marked as completed (`✓`) once local midnight (00:00)
 * of the following day has passed while the streak was active.
 */
export function getCurrentWeekCalendar(
	startDate: string | number | null,
	endDate: string | number | null = null,
	now: number = Date.now(),
): WeekDayStatus[] {
	const today = new Date(now);
	const startOfToday = new Date(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);

	// Monday = 0 ... Sunday = 6
	const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
	const startOfWeek = new Date(startOfToday);
	startOfWeek.setDate(startOfToday.getDate() - currentDayIndex);

	const startMs = startDate ? new Date(startDate).getTime() : null;
	const endMs = endDate ? new Date(endDate).getTime() : now;

	const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

	return weekLabels.map((label, index) => {
		const dayStart = new Date(startOfWeek);
		dayStart.setDate(startOfWeek.getDate() + index);

		const nextDayMidnight = new Date(dayStart);
		nextDayMidnight.setDate(dayStart.getDate() + 1);

		const isToday = dayStart.getTime() === startOfToday.getTime();
		const hasMidnightPassed = now >= nextDayMidnight.getTime();

		const wasActiveDuringDay =
			startMs !== null &&
			startMs < nextDayMidnight.getTime() &&
			endMs >= nextDayMidnight.getTime();

		const isCompleted = hasMidnightPassed && wasActiveDuringDay;

		const year = dayStart.getFullYear();
		const month = String(dayStart.getMonth() + 1).padStart(2, "0");
		const day = String(dayStart.getDate()).padStart(2, "0");

		return {
			label,
			dateKey: `${year}-${month}-${day}`,
			isCompleted,
			isToday,
		};
	});
}