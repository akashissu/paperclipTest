import { Pill, RefreshCw } from 'lucide-react';
import { prescriptions } from '../../data/patient-portal-data';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

export function PrescriptionPanel() {
  return (
    <section>
      <div className="section-head"><h2>Prescriptions</h2></div>
      <div className="stack-grid">
        {prescriptions.map((item) => (
          <Card key={item.id}>
            <div className="row-between">
              <h3>{item.medication}</h3>
              <Badge tone={item.refillsRemaining <= 1 ? 'warning' : 'success'}>
                {item.refillsRemaining} refill{item.refillsRemaining === 1 ? '' : 's'} left
              </Badge>
            </div>
            <p className="small"><Pill size={14} /> {item.dosage}</p>
            <p className="muted small">Prescribed by {item.doctor}</p>
            <p className="muted small">Refill due: {item.refillDue}</p>
            <Button className="compact"><RefreshCw size={13} /> Refill request</Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
