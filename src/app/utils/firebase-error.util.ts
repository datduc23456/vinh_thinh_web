export function firebaseErrorMessage(err: unknown): string {
  if (err && typeof err === 'object') {
    const e = err as { code?: string; message?: string };
    if (e.code === 'permission-denied' || e.code === 'storage/unauthorized') {
      return 'Bị chặn quyền. Chạy: npm run firebase:rules (deploy Firestore + Storage rules).';
    }
    if (e.code === 'storage/unauthenticated') {
      return 'Storage yêu cầu đăng nhập hoặc rules chưa cho phép ghi.';
    }
    if (e.message) {
      return e.message;
    }
  }
  if (err instanceof Error) {
    return err.message;
  }
  return 'Lỗi không xác định';
}
