import { LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import { Button } from '../ui/button';

export function TopHeader() {
  return (
    <header className="top-header">
      <div>
        <p className="muted small">Patient Portal</p>
        <h1>Your Health Overview</h1>
        <p className="muted">Secure access to appointments, labs, prescriptions, and care messages.</p>
      </div>
      <div className="header-actions">
        <span className="chip"><ShieldCheck size={14} /> HIPAA-aware experience</span>
        <Button><LockKeyhole size={14} /> Privacy Settings</Button>
        <Button className="ghost"><UserRound size={14} /> Account</Button>
      </div>
    </header>
  );
}
