export function toPersianNumbers(text) {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(text).replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
}

export function maskPhoneNumber(phoneNumber) {
  const phoneStr = String(phoneNumber);
  return toPersianNumbers(phoneStr.slice(7, 11) + "***" + phoneStr.slice(0, 4));
}

export function thousandSeparator(num) {
  if (!num && num !== 0) return "";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
