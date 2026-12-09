const IST_OFFSET_MINUTES = 5 * 60 + 30;

/** Formats the current moment as a 12-hour IST clock string. */
export function istClock(date = new Date()) {
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const istMinutes = (utcMinutes + IST_OFFSET_MINUTES) % 1440;
  const hours24 = Math.floor(istMinutes / 60);
  const minutes = istMinutes % 60;
  const seconds = date.getUTCSeconds();
  const suffix = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${pad(hours12)}:${pad(minutes)}:${pad(seconds)} ${suffix} IST`;
}
