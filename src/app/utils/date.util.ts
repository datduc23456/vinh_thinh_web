export function formatFirestoreDate(value: unknown): string {
  if (!value) return '—';

  if (value instanceof Date) {
    return value.toLocaleString('vi-VN');
  }

  if (typeof value === 'object' && value !== null && 'seconds' in value) {
    const seconds = (value as { seconds: number }).seconds;
    return new Date(seconds * 1000).toLocaleString('vi-VN');
  }

  if (typeof value === 'object' && value !== null && 'toDate' in value) {
    const toDate = (value as { toDate: () => Date }).toDate;
    if (typeof toDate === 'function') {
      return toDate.call(value).toLocaleString('vi-VN');
    }
  }

  return '—';
}
