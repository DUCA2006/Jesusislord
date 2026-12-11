// Formats a number as Nigerian Naira, for example ₦2,500.
export function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Turns a display name into a simple username, for example "Nelson Ade" becomes "nelsonade".
export function makeUsername(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 30);
}
