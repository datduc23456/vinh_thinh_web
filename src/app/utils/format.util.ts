export function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + ' ₫';
}

export function discountPercent(price: number, originalPrice: number): number {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
