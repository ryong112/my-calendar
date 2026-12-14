// Empty times are optional. Invalid text stays distinct from a cleared time.
export function parseDirectTime(input) {
  const text = input.trim();
  if (text === "") return "";
  const parts = /^(\d{1,2}):(\d{1,2})$/.exec(text);
  if (!parts && !/^\d{1,4}$/.test(text)) return null;
  const hour = Number(parts ? parts[1] : text.length <= 2 ? text : text.slice(0, -2));
  const minute = Number(parts ? parts[2] : text.length <= 2 ? 0 : text.slice(-2));
  if (hour > 23 || minute > 59) return null;
  return String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
}

// 930 is already complete, but 123 could still become 12:30.
export function isCompleteTime(input) {
  return /^\d{4}$|^\d{1,2}:\d{2}$/.test(input) ||
    /^[3-9]\d{2}$/.test(input);
}

export function formatInputTime(value) {
  if (!/^\d{2}:\d{2}$/.test(value)) return value;
  const hour = Number(value.slice(0, 2));
  return (hour < 12 ? "오전 " : "오후 ") + (hour % 12 || 12) + "시 " + value.slice(3) + "분";
}
