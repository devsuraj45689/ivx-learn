/** National Indian mobile number: 10 digits, first digit 5–9, no symbols. */
export function indiaMobileError(value: string, showIncomplete = false) {
  if (!value) return showIncomplete ? "Enter a 10-digit mobile number." : "";
  if (!/^\d+$/.test(value)) return "Use numbers only. No spaces or special characters.";
  if (!/^[5-9]/.test(value)) return "Number must start with 5, 6, 7, 8, or 9.";
  if (value.length !== 10) return showIncomplete ? "Enter 10 digits only." : "";
  return "";
}

export function clampIndiaMobile(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length > 10) digits = digits.slice(2);
  return digits.slice(0, 10);
}
