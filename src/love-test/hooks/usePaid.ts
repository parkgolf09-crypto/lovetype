import { useEffect, useState } from 'react';
import { hasPaid, subscribePaid } from '../lib/iap';

export function usePaid(): boolean {
  const [paid, setPaid] = useState(hasPaid());
  useEffect(() => subscribePaid(() => setPaid(hasPaid())), []);
  return paid;
}
