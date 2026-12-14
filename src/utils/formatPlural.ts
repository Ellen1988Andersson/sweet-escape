export function formatPlural(
	count: number,
	singular: string,
	plural = `${singular}s`,
): string {
	return `${count} ${Math.abs(count) === 1 ? singular : plural}`;
}

export function formatDays(count: number): string {
	return formatPlural(count, "day");
}