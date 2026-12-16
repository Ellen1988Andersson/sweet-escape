import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import AppIcon from "./AppIcon";
import Button from "./Button";
import {
	addDays,
	diffCalendarDays,
	parseToLocalStartOfDayOrToday,
	toLocalDateKey,
} from "../utils/date";

const WEEKDAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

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
	const [today] = useState<Date>(() => {
		const now = new Date();
		return new Date(now.getFullYear(), now.getMonth(), now.getDate());
	});
	const todayKey = toLocalDateKey(today);

	const safeTargetDays = Math.max(1, targetDays);

	const goalStart = useMemo(
		() => parseToLocalStartOfDayOrToday(startDate),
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
	const [prevGoalStartKey, setPrevGoalStartKey] = useState(goalStartKey);

	if (goalStartKey !== prevGoalStartKey) {
		setPrevGoalStartKey(goalStartKey);
		setViewYear(goalStart.getFullYear());
		setViewMonth(goalStart.getMonth());
	}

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
		<div className="mt-4 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-3.5 text-(--color-badge-text) shadow-(--color-shadow)">
			{/* Month navigation header */}
			<div className="flex items-center justify-between gap-2 pb-3">
				<Button
					type="button"
					size="icon"
					variant="primary"
					onClick={handlePrevMonth}
					ariaLabel="Previous month"
					className="h-9 w-9 shrink-0 rounded-xl border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-primary) text-(--color-badge) transition active:translate-y-0.5 hover:opacity-90"
				>
					<Icon icon="solar:alt-arrow-left-bold" width={18} height={18} />
				</Button>

				<div className="flex min-w-0 flex-col items-center gap-1">
					<h3 className="text-center text-sm font-black tracking-wide text-(--color-badge-text) sm:text-base">
						{monthLabel}
					</h3>

					{!isViewingGoalMonth && (
						<button
							type="button"
							onClick={handleJumpToGoalStart}
							className="cursor-pointer text-(--color-primary) underline underline-offset-2 transition-opacity hover:opacity-75 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-focus)"
						>
							Back to goal start
						</button>
					)}
				</div>

				<Button
					type="button"
					size="icon"
					variant="primary"
					onClick={handleNextMonth}
					ariaLabel="Next month"
					className="h-9 w-9 shrink-0 rounded-xl border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-primary) text-(--color-badge) transition active:translate-y-0.5 hover:opacity-90"
				>
					<Icon icon="solar:alt-arrow-right-bold" width={18} height={18} />
				</Button>
			</div>

			{/* Weekday headers */}
			<div className="grid grid-cols-7 gap-1 text-center">
				{WEEKDAY_HEADERS.map((dayName) => (
					<div
						key={dayName}
						className="py-1 text-[11px] font-black uppercase tracking-wide text-(--color-badge-text)"
					>
						{dayName}
					</div>
				))}
			</div>

			{/* Calendar days grid */}
			<div className="mt-1 grid grid-cols-7 gap-1">
				{calendarDays.map((day) => {
					let cellClasses =
						"border border-transparent bg-transparent text-(--color-badge-text)";

					if (day.isToday) {
						cellClasses =
							"border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-icon) text-(--color-badge-text)";
					} else if (day.isCompleted) {
						cellClasses =
							"border-2 border-b-[3px] border-(--color-primary-dark) bg-(--color-accent-hover) text-(--color-badge-text)";
					} else if (day.inGoalPeriod) {
						cellClasses =
							"border border-(--color-primary-dark) bg-(--color-primary) text-(--color-badge)";
					} else if (day.isCurrentMonth) {
						cellClasses =
							"border border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text)";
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
								<AppIcon
									icon="fa6-solid:check"
									size={10}
									className="mt-0.5 text-(--color-primary)!"
								/>
							)}
							{!day.isCompleted && day.inGoalPeriod && (
								<span
									aria-hidden="true"
									className="mt-0.5 text-[8px] font-black uppercase tracking-wider"
								>
									GOAL
								</span>
							)}
							{!day.isCompleted && !day.inGoalPeriod && day.hasCheckIn && (
								<span
									aria-hidden="true"
									className="mt-0.5 h-1.5 w-1.5 rounded-full bg-(--color-icon)"
								/>
							)}
						</div>
					);
				})}
			</div>

			{/* Legend */}
			<div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-(--color-primary-dark) pt-2.5 text-[11px] font-extrabold text-(--color-badge-text)">
				<div className="flex items-center gap-1.5">
					<span className="inline-block h-3 w-3 rounded-sm border-2 border-(--color-primary-dark) bg-(--color-accent-hover)" />
					<span>Completed</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="inline-block h-3 w-3 rounded-sm border border-(--color-primary-dark) bg-(--color-primary)" />
					<span>Goal day</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="inline-block h-3 w-3 rounded-sm border-2 border-(--color-primary-dark) bg-(--color-icon)" />
					<span>Today</span>
				</div>
			</div>
		</div>
	);
};

export default GoalCalendar;