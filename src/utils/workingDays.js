import { OHB_HOLIDAYS } from './constants';

const holidaySet = new Set(OHB_HOLIDAYS.map(h => h.date));

function formatDateISO(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isWorkingDay(date) {
  const day = new Date(date).getDay();
  if (day === 5 || day === 6) return false;
  return !holidaySet.has(formatDateISO(date));
}

export function addWorkingDays(startDate, workingDays) {
  let date = new Date(startDate);
  let added = 0;
  while (added < workingDays) {
    date.setDate(date.getDate() + 1);
    if (isWorkingDay(date)) added++;
  }
  return date;
}

export function subtractWorkingDays(startDate, workingDays) {
  let date = new Date(startDate);
  let subtracted = 0;
  while (subtracted < workingDays) {
    date.setDate(date.getDate() - 1);
    if (isWorkingDay(date)) subtracted++;
  }
  return date;
}

export function workingDaysBetween(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (start > end) return -workingDaysBetween(endDate, startDate);

  let count = 0;
  let current = new Date(start);
  while (current < end) {
    current.setDate(current.getDate() + 1);
    if (isWorkingDay(current)) count++;
  }
  return count;
}

export function nextWorkingDay(date) {
  let next = new Date(date);
  next.setDate(next.getDate() + 1);
  while (!isWorkingDay(next)) {
    next.setDate(next.getDate() + 1);
  }
  return next;
}

export function getDateVariance(plannedDate, actualDate) {
  return workingDaysBetween(plannedDate, actualDate);
}

export function formatDate(date, fmt = 'medium') {
  const d = new Date(date);
  const options = {
    short: { day: 'numeric', month: 'short' },
    medium: { day: 'numeric', month: 'short', year: 'numeric' },
    long: { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' },
  };
  return d.toLocaleDateString('en-GB', options[fmt] || options.medium);
}

export { formatDateISO };
