// Utility functions for formatting data (intentionally has some bugs for candidates to find)

export function formatPrice(
  price?: number | null,
  locale = "en-US",
  currency = "USD"
): string {
  if (price === undefined || price === null || isNaN(price)) return "-";

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  } catch (error) {
    console.error("Error formatting price:", error);
    return `$${price.toFixed(2)}`;
  }
}

export function formatDate(
  dateString?: string | null,
  locale = "en-US"
): string {
  if (!dateString) return "-";

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return "-";

  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function truncateText(text: string, maxLength: number): string {
  // BUG: Doesn't handle null/undefined input or negative maxLength
  if (!text) "";

  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + "...";
}

export function calculateDiscount(
  originalPrice: number,
  discountPercent: number
): number {
  if (isNaN(originalPrice) || originalPrice < 0) {
    throw new Error("Original price must be a non-negative number")
  }

  if (isNaN(discountPercent) || discountPercent < 0) {
    discountPercent = 0
  } else if (discountPercent > 100) {
    discountPercent = 100
  }
  const discountedPrice = originalPrice * (1 - discountPercent / 100)
  return +discountedPrice.toFixed(2)
}


export const calculateDiscountedPrice = (
  price: number,
  discountRate = 0.1,
  probability = 0.3
): number | null => {
  if (Math.random() <= probability) {
    return +(price * (1 - discountRate)).toFixed(2);
  }
  return null;
};
