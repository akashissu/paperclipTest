import type { PropsWithChildren } from 'react';

type BadgeProps = PropsWithChildren<{ tone?: 'neutral' | 'success' | 'warning' | 'info' }>;

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
