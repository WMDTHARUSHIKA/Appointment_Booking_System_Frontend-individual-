// src/utils/feeFormat.js
export function getFormattedPrice(amount) {
  if (amount == null) return "N/A";

  const n = Number(amount);
  if (Number.isNaN(n)) return "N/A";

  return (
    "LKR " +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default getFormattedPrice;