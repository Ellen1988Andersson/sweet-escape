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
	hasStarted: boolean;
	startsInHours: number;
	startsInMinutes: number;
}

export interface WeekDayStatus {
	label: string;
	dateKey: string;
	isCompleted: boolean;
	isToday: boolean;
}

function getStartOfLocalDayMs(dateInput: string | number): number {
	if (typeof dateInput === "string") {
		const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateInput.trim());
		if (dateOnlyMatch) {
			const year = Number(dateOnlyMatch[1]);
			const month = Number(dateOnlyMatch[2]);
			const day = Number(dateOnlyMatch[3]);
			return new Date(year, month - 1, day, 0, 0, 0, 0).getTime();
		}
	}

	const parsed = new Date(dateInput);
	if (Number.isNaN(parsed.getTime())) {
		return Number.NaN;
	}

	return new Date(
		parsed.getFullYear(),
		parsed.getMonth(),
		parsed.getDate(),
		0,
		0,
		0,
		0,
	).getTime();
}

export function calculateJourneyProgress(
	startDate: string | number,
	goalDays: number,
	now: number = Date.now(),
): JourneyProgress {
	const periodStartMidnightMs = getStartOfLocalDayMs(startDate);

	if (Number.isNaN(periodStartMidnightMs) || goalDays <= 0) {
		return {
			completedDays: 0,
			goalDays: Math.max(0, goalDays),
			goalPercentage: 0,
			dailyPercentage: 0,
			hoursLeft: 24,
			minutesLeft: 0,
			isGoalCompleted: false,
			hasStarted: true,
			startsInHours: 0,
			startsInMinutes: 0,
		};
	}

	if (now < periodStartMidnightMs) {
		const remainingUntilStartMs = Math.max(0, periodStartMidnightMs - now);
		const totalMinutesUntilStart = Math.ceil(
			remainingUntilStartMs / MS_PER_MINUTE,
		);
		const startsInHours = Math.floor(totalMinutesUntilStart / 60);
		const startsInMinutes = totalMinutesUntilStart % 60;

		return {
			completedDays: 0,
			goalDays,
			goalPercentage: 0,
			dailyPercentage: 0,
			hoursLeft: 24,
			minutesLeft: 0,
			isGoalCompleted: false,
			hasStarted: false,
			startsInHours,
			startsInMinutes,
		};
	}

	const nowDate = new Date(now);
	const startOfCurrentDayMs = new Date(
		nowDate.getFullYear(),
		nowDate.getMonth(),
		nowDate.getDate(),
		0,
		0,
		0,
		0,
	).getTime();
	const nextMidnightMs = startOfCurrentDayMs + MS_PER_DAY;

	const elapsedCalendarDays = Math.max(
		0,
		Math.floor((startOfCurrentDayMs - periodStartMidnightMs) / MS_PER_DAY),
	);

	if (elapsedCalendarDays >= goalDays) {
		return {
			completedDays: goalDays,
			goalDays,
			goalPercentage: 100,
			dailyPercentage: 100,
			hoursLeft: 0,
			minutesLeft: 0,
			isGoalCompleted: true,
			hasStarted: true,
			startsInHours: 0,
			startsInMinutes: 0,
		};
	}

	const completedDays = elapsedCalendarDays;
	const goalPercentage = Math.min(
		100,
		Math.round((completedDays / goalDays) * 100),
	);

	const elapsedInCurrentDay = Math.max(0, now - startOfCurrentDayMs);
	const dailyPercentage = Math.min(
		100,
		Math.max(0, Math.floor((elapsedInCurrentDay / MS_PER_DAY) * 100)),
	);

	const remainingMs = Math.max(0, nextMidnightMs - now);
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
		hasStarted: true,
		startsInHours: 0,
		startsInMinutes: 0,
	};
}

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

	const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
	const startOfWeek = new Date(startOfToday);
	startOfWeek.setDate(startOfToday.getDate() - currentDayIndex);

	const periodStartMs = startDate ? getStartOfLocalDayMs(startDate) : null;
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
			periodStartMs !== null &&
			!Number.isNaN(periodStartMs) &&
			periodStartMs <= dayStart.getTime() &&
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