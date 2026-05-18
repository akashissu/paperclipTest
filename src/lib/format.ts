import { format } from 'date-fns';

export function formatToday() {
  return format(new Date(), 'EEEE, MMM d');
}
