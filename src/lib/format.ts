import { format } from 'date-fns';

export function formatVisitDate(dateInput: string) {
  return format(new Date(dateInput), 'EEE, MMM d · h:mm a');
}
