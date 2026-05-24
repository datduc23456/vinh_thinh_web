export interface CompanySettings {
  companyName: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  logoUrl?: string;
  logoPath?: string;
}

export const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  companyName: 'Vĩnh Thịnh',
  description:
    'Cửa hàng máy tính uy tín — Laptop, PC, màn hình và phụ kiện chính hãng với giá tốt nhất.',
  address: 'Nam Định',
  phone: '0932298999',
  email: 'support@techstore.vn',
  hours: '8:00 - 21:00 hàng ngày',
};
