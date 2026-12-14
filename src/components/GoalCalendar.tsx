import { useEffect, useMemo, useState } from "react";
import { Icon } from "@iconify/react";

const WEEKDAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function toLocalDateKey(date: Date): string {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function parseToLocalStartOfDay(dateInput: string): Date {
	const isoDateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateInput.trim());
	if (isoDateOnlyMatch) {
		const year = Number(isoDateOnlyMatch[1]);
		const month = Number(isoDateOnlyMatch[2]);
		const day = Number(isoDateOnlyMatch[3]);
		return new Date(year, month - 1, day);
	}

	const parsed = new Date(dateInput);
	if (Number.isNaN(parsed.getTime())) {
		const now = new Date();
		return new Date(now.getFullYear(), now.getMonth(), now.getDate());
	}

	return new Date(
		parsed.getFullYear(),
		parsed.getMonth(),
		parsed.getDate(),
	);
}

function addDays(date: Date, days: number): Date {
	const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
	next.setDate(next.getDate() + days);
	return next;
}

function diffCalendarDays(startDay: Date, endDay: Date): number {
	const utcStart = Date.UTC(
		startDay.getFullYear(),
		startDay.getMonth(),
		startDay.getDate(),
	);
	const utcEnd = Date.UTC(
		endDay.getFullYear(),
		endDay.getMonth(),
		endDay.getDate(),
	);
	const msPerDay = 24 * 60 * 60 * 1000;
	return Math.floor((utcEnd - utcStart) / msPerDay);
}

export interface GoalCalendarProps {
	startDate: string;
	targetDays: number;
	completedDays: number;
	checkInDateKeys?: Set<string>;
}

const GoalCalendar: React.FC<GoalCalendarProps> = ({
	startDate,
	targetDays,
	completedDays,
	checkInDateKeys,
}) => {
	const today = useMemo(() => {
		const now = new Date();
		return new Date(now.getFullYear(), now.getMonth(), now.getDate());
	}, []);
	const todayKey = toLocalDateKey(today);

	const safeTargetDays = Math.max(1, targetDays);

	const goalStart = useMemo(
		() => parseToLocalStartOfDay(startDate),
		[startDate],
	);
	const goalEnd = useMemo(
		() => addDays(goalStart, safeTargetDays - 1),
		[goalStart, safeTargetDays],
	);

	const goalStartKey = toLocalDateKey(goalStart);
	const goalEndKey = toLocalDateKey(goalEnd);

	const elapsedCalendarDaysBeforeToday = Math.max(
		0,
		diffCalendarDays(goalStart, today),
	);

	const effectiveCompletedDays = Math.min(
		safeTargetDays,
		Math.max(0, Math.floor(completedDays), elapsedCalendarDaysBeforeToday),
	);

	const completedPeriodKeys = useMemo(() => {
		const keys = new Set<string>();
		for (let i = 0; i < effectiveCompletedDays; i++) {
			keys.add(toLocalDateKey(addDays(goalStart, i)));
		}
		return keys;
	}, [goalStart, effectiveCompletedDays]);

	const [viewYear, setViewYear] = useState(goalStart.getFullYear());
	const [viewMonth, setViewMonth] = useState(goalStart.getMonth());

	useEffect(() => {
		setViewYear(goalStart.getFullYear());
		setViewMonth(goalStart.getMonth());
	}, [goalStart]);

	const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
		"en-US",
		{
			month: "long",
			year: "numeric",
		},
	);

	const calendarDays = useMemo(() => {
		const firstOfMonth = new Date(viewYear, viewMonth, 1);
		const mondayOffset = (firstOfMonth.getDay() + 6) % 7;
		const gridStart = addDays(firstOfMonth, -mondayOffset);
		const completedSet = completedPeriodKeys ?? new Set<string>();
		const checkInSet = checkInDateKeys instanceof Set ? checkInDateKeys : null;

		return Array.from({ length: 42 }, (_, index) => {
			const date = addDays(gridStart, index);
			const dateKey = toLocalDateKey(date);
			const isCurrentMonth =
				date.getFullYear() === viewYear && date.getMonth() === viewMonth;
			const inGoalPeriod = dateKey >= goalStartKey && dateKey <= goalEndKey;
			const isCompleted = completedSet.has(dateKey);
			const hasCheckIn = checkInSet ? checkInSet.has(dateKey) : false;
			const isToday = dateKey === todayKey;

			return {
				dateKey,
				dayNumber: date.getDate(),
				isCurrentMonth,
				inGoalPeriod,
				isCompleted,
				hasCheckIn,
				isToday,
			};
		});
	}, [
		viewYear,
		viewMonth,
		goalStartKey,
		goalEndKey,
		completedPeriodKeys,
		checkInDateKeys,
		todayKey,
	]);

	function handlePrevMonth() {
		if (viewMonth === 0) {
			setViewYear((y) => y - 1);
			setViewMonth(11);
		} else {
			setViewMonth((m) => m - 1);
		}
	}

	function handleNextMonth() {
		if (viewMonth === 11) {
			setViewYear((y) => y + 1);
			setViewMonth(0);
		} else {
			setViewMonth((m) => m + 1);
		}
	}

	function handleJumpToGoalStart() {
		setViewYear(goalStart.getFullYear());
		setViewMonth(goalStart.getMonth());
	}

	const isViewingGoalMonth =
		viewYear === goalStart.getFullYear() && viewMonth === goalStart.getMonth();

	return (
		<div className="mt-4 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-white p-3.5 text-(--color-primary) shadow-[inset_0_2px_0_rgba(255,255,255,0.95)]">
			{/* Month navigation header */}
			<div className="flex items-center justify-between gap-2 pb-3">
				<button
					type="button"
					onClick={handlePrevMonth}
					aria-label="Previous month"
					className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition active:translate-y-0.5 hover:opacity-80"
				>
					<Icon icon="solar:alt-arrow-left-bold" width={18} height={18} />
				</button>

				<div className="flex items-center gap-2">
					<h3 className="text-sm font-black tracking-wide text-(--color-primary) sm:text-base">
						{monthLabel}
					</h3>
					{!isViewingGoalMonth && (
						<button
							type="button"
							onClick={handleJumpToGoalStart}
							className="rounded-lg border-2 border-(--color-primary-dark) bg-(--color-badge) px-2 py-0.5 text-[11px] font-extrabold text-(--color-badge-text) hover:opacity-80"
						>
							Goal start
						</button>
					)}
				</div>

				<button
					type="button"
					onClick={handleNextMonth}
					aria-label="Next month"
					className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition active:translate-y-0.5 hover:opacity-80"
				>
					<Icon icon="solar:alt-arrow-right-bold" width={18} height={18} />
				</button>
			</div>

			{/* Weekday headers */}
			<div className="grid grid-cols-7 gap-1 text-center">
				{WEEKDAY_HEADERS.map((dayName) => (
					<div
						key={dayName}
						className="py-1 text-[11px] font-black uppercase tracking-wide text-(--color-primary)/70"
					>
						{dayName}
					</div>
				))}
			</div>

			{/* Calendar days grid */}
			<div className="mt-1 grid grid-cols-7 gap-1">
				{calendarDays.map((day) => {
					let cellClasses =
						"border border-transparent bg-transparent text-(--color-primary)/35";

					if (day.isToday) {
						cellClasses =
							"border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-[inset_0_1.5px_0_rgba(255,255,255,0.9)]";
					} else if (day.isCompleted) {
						// Completed days stay green in both themes
						cellClasses =
							"border-2 border-b-[3px] border-(--color-primary-dark) bg-[#34C712] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.6)]";
					} else if (day.inGoalPeriod && day.isCurrentMonth) {
						cellClasses =
							"border border-(--color-primary)/35 bg-(--color-badge)/55 text-(--color-primary)";
					} else if (day.inGoalPeriod) {
						cellClasses =
							"border border-(--color-primary)/20 bg-(--color-badge)/30 text-(--color-primary)/65";
					} else if (day.isCurrentMonth) {
						cellClasses =
							"border border-(--color-primary)/15 bg-(--color-primary)/5 text-(--color-primary)";
					}

					return (
						<div
							key={day.dateKey}
							title={
								day.isToday
									? `${day.dateKey} · Today${day.isCompleted ? " · Completed" : day.inGoalPeriod ? " · Goal day" : ""}`
									: day.isCompleted
										? `${day.dateKey} · Completed`
										: day.inGoalPeriod
											? `${day.dateKey} · Goal day`
											: day.dateKey
							}
							className={`relative flex h-10 flex-col items-center justify-center rounded-xl text-xs font-extrabold transition-colors sm:h-11 ${cellClasses}`}
						>
							<span className="leading-none">{day.dayNumber}</span>
							{day.isCompleted && (
								<span
									aria-hidden="true"
									className="mt-0.5 text-[10px] font-black leading-none"
								>
									✓
								</span>
							)}
							{!day.isCompleted && day.inGoalPeriod && (
								<span
									aria-hidden="true"
									className="mt-0.5 text-[8px] font-black uppercase tracking-wider text-(--color-primary)/80"
								>
									GOAL
								</span>
							)}
							{!day.isCompleted && !day.inGoalPeriod && day.hasCheckIn && (
								<span
									aria-hidden="true"
									className="mt-0.5 h-1.5 w-1.5 rounded-full bg-(--color-primary)"
								/>
							)}
						</div>
					);
				})}
			</div>

			{/* Legend */}
			<div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-(--color-primary)/15 pt-2.5 text-[11px] font-extrabold text-(--color-primary)">
				<div className="flex items-center gap-1.5">
					<span className="inline-block h-3 w-3 rounded-sm border border-(--color-primary-dark) bg-[#34C712]" />
					<span>Completed</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="inline-block h-3 w-3 rounded-sm border border-(--color-primary)/35 bg-(--color-badge)/55" />
					<span>Goal day</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="inline-block h-3 w-3 rounded-sm border-2 border-(--color-primary-dark) bg-(--color-badge)" />
					<span>Today</span>
				</div>
			</div>
		</div>
	);
};

export default GoalCalendar;