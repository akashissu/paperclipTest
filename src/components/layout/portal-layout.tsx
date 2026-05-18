import type { PropsWithChildren } from 'react';

export function PortalLayout({ children }: PropsWithChildren) {
  return (
    <div className="portal-shell">
      <div className="portal-container">{children}</div>
    </div>
  );
}
