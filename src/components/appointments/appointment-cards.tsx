import { CalendarClock, MapPin, Stethoscope } from 'lucide-react';
import { appointments } from '../../data/patient-portal-data';
import { formatVisitDate } from '../../lib/format';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

export function AppointmentCards() {
  return (
    <section>
      <div className="section-head"><h2>Appointments</h2></div>
      <div className="stack-grid">
        {appointments.map((item) => (
          <Card key={item.id} className="appointment-card">
            <div className="row-between">
              <div>
                <h3>{item.doctorName}</h3>
                <p className="muted small"><Stethoscope size={14} /> {item.specialty}</p>
              </div>
              <Badge tone={item.status === 'Upcoming' ? 'info' : 'neutral'}>{item.status}</Badge>
            </div>
            <p className="small"><CalendarClock size={14} /> {formatVisitDate(item.dateTime)} · {item.visitType}</p>
            <p className="small"><MapPin size={14} /> {item.location}</p>
            <div className="actions-row">
              <Button className="compact">View details</Button>
              {item.status === 'Upcoming' && <Button className="compact ghost">Check in</Button>}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
