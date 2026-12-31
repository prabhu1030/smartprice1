const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format a number using Indian Rupee grouping, e.g. ₹1,14,900 */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function formatUpdatedAgo(minutesAgo: number): string {
  if (minutesAgo <= 1) return "Updated just now";
  if (minutesAgo < 60) return `Updated ${minutesAgo} mins ago`;
  const hours = Math.floor(minutesAgo / 60);
  return `Updated ${hours}h ago`;
}
