import { differenceInDays, addDays, parseISO, isValid, startOfDay } from 'date-fns';
import { CyclePhase, Profile, CycleInfo, PregnancyInfo } from '../types';

export function getCycleInfo(profile: Profile, today: Date = new Date()): CycleInfo | null {
  if (profile.mode !== 'period' || !profile.lastPeriodStart) return null;

  const lastPeriodStart = parseISO(profile.lastPeriodStart);
  if (!isValid(lastPeriodStart)) return null;

  const cycleLength = profile.avgCycleLength || 28;
  const periodLength = profile.avgPeriodLength || 5;
  const todayStart = startOfDay(today);

  let currentCycleStart = startOfDay(lastPeriodStart);
  while (addDays(currentCycleStart, cycleLength) <= todayStart) {
    currentCycleStart = addDays(currentCycleStart, cycleLength);
  }

  const dayOfCycle = Math.max(1, differenceInDays(todayStart, currentCycleStart) + 1);
  const nextPeriodDate = addDays(currentCycleStart, cycleLength);
  const daysUntilNextPeriod = Math.max(0, differenceInDays(nextPeriodDate, todayStart));

  const ovulationDayOfCycle = Math.max(periodLength + 2, cycleLength - 14);
  const ovulationDate = addDays(currentCycleStart, ovulationDayOfCycle - 1);
  const rawDaysUntilOvulation = differenceInDays(ovulationDate, todayStart);

  let phase: CyclePhase;
  if (dayOfCycle <= periodLength) {
    phase = 'menstrual';
  } else if (dayOfCycle < ovulationDayOfCycle - 1) {
    phase = 'follicular';
  } else if (dayOfCycle <= ovulationDayOfCycle + 1) {
    phase = 'ovulation';
  } else {
    phase = 'luteal';
  }

  const isPMS = phase === 'luteal' && daysUntilNextPeriod <= 7;

  return {
    phase,
    dayOfCycle,
    cycleLength,
    daysUntilNextPeriod,
    daysUntilOvulation: rawDaysUntilOvulation >= 0 ? rawDaysUntilOvulation : null,
    nextPeriodDate,
    isPMS,
    ovulationDate,
  };
}

export function getPregnancyInfo(profile: Profile, today: Date = new Date()): PregnancyInfo | null {
  if (profile.mode !== 'pregnancy' || !profile.dueDate) return null;

  const dueDate = parseISO(profile.dueDate);
  if (!isValid(dueDate)) return null;

  const todayStart = startOfDay(today);
  const daysUntilDueDate = differenceInDays(startOfDay(dueDate), todayStart);
  const totalDaysPregnant = 280 - daysUntilDueDate;

  if (totalDaysPregnant < 0) return null;

  const week = Math.floor(totalDaysPregnant / 7) + 1;
  const dayInWeek = totalDaysPregnant % 7;

  let trimester: 1 | 2 | 3;
  if (week <= 12) trimester = 1;
  else if (week <= 26) trimester = 2;
  else trimester = 3;

  return {
    week: Math.min(week, 42),
    dayInWeek,
    trimester,
    daysUntilDueDate: Math.max(0, daysUntilDueDate),
    dueDate,
  };
}
