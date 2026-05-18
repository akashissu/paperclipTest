import { MessageSquareMore } from 'lucide-react';
import { doctorMessages } from '../../data/patient-portal-data';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export function DoctorMessages() {
  return (
    <section>
      <div className="section-head"><h2>Doctor Messages</h2></div>
      <Card>
        <ul className="stack-list">
          {doctorMessages.map((msg) => (
            <li key={msg.id} className="stack-item">
              <div className="row-between">
                <p className="strong"><MessageSquareMore size={14} /> {msg.sender}</p>
                {msg.unread ? <Badge tone="info">Unread</Badge> : <span className="muted small">Read</span>}
              </div>
              <p className="small">{msg.preview}</p>
              <p className="muted small">{msg.time}</p>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
