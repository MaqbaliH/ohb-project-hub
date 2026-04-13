import { workingDaysBetween } from './workingDays';

export function calculateHealth(project, milestones = []) {
  if (project.status === 'Completed') return 'Green';
  if (project.status === 'Cancelled') return 'Red';

  const baselineEnd = new Date(project.baselineEndDate);
  const targetEnd = new Date(project.targetEndDate);
  const startDate = new Date(project.startDate);

  const varianceDays = workingDaysBetween(baselineEnd, targetEnd);
  const totalDuration = workingDaysBetween(startDate, baselineEnd);
  const variancePercent = totalDuration > 0 ? (varianceDays / totalDuration) * 100 : 0;

  const criticalDelayed = milestones.some(
    m => m.level === 'L1' && m.status === 'Delayed'
  );

  if (variancePercent > 15 || criticalDelayed) return 'Red';
  if (variancePercent > 5) return 'Amber';
  return 'Green';
}
