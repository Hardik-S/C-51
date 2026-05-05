export const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function getNextDay(currentDay) {
  const currentIndex = DAYS.indexOf(currentDay);

  if (currentIndex === -1) {
    return DAYS[0];
  }

  return DAYS[(currentIndex + 1) % DAYS.length];
}
