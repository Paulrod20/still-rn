export function calendarWeeks(month: Date) {
  const year = month.getFullYear();
  const index = month.getMonth();
  const leadingDays = new Date(year, index, 1).getDay();
  const daysInMonth = new Date(year, index + 1, 0).getDate();
  const weekCount = Math.ceil((leadingDays + daysInMonth) / 7);

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - leadingDays + 1;
      return day >= 1 && day <= daysInMonth ? new Date(year, index, day) : null;
    }),
  );
}
