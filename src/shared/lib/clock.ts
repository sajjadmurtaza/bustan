export type Clock = {
  now(): Date;
};

export const systemClock: Clock = {
  now: () => new Date(),
};

export function createFixedClock(iso: string): Clock {
  const date = new Date(iso);
  return { now: () => date };
}
