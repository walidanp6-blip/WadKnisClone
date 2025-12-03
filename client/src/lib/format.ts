import { formatDistanceToNow } from "date-fns";

export function formatPrice(price: number, currency: string = "DZD"): string {
  return `${price.toLocaleString()} ${currency}`;
}

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
}
