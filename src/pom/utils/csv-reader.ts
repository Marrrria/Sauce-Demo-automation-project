import fs from 'fs';
import path from 'path';

export interface CheckoutData {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function readCheckoutData(): CheckoutData[] {
  const filePath = path.resolve(process.cwd(), 'data', 'checkout_data.csv'); // <- changed
  if (!fs.existsSync(filePath)) {
    throw new Error(`checkout_data.csv not found at ${filePath}`);
  }
  const content = fs.readFileSync(filePath, 'utf-8').trim();
  const [header, ...rows] = content.split(/\r?\n/);
  const headers = header.split(',').map(h => h.trim());
  return rows.map(row => {
    const values = row.split(',').map(v => v.trim());
    return headers.reduce((acc, key, index) => {
      acc[key] = values[index] ?? '';
      return acc;
    }, {} as any);
  });
}
