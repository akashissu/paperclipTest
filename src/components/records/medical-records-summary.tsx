import { FileText } from 'lucide-react';
import { medicalRecords } from '../../data/patient-portal-data';
import { Card } from '../ui/card';

export function MedicalRecordsSummary() {
  return (
    <section>
      <div className="section-head"><h2>Medical Records</h2></div>
      <Card>
        <ul className="stack-list">
          {medicalRecords.map((record) => (
            <li key={record.label} className="stack-item row-between">
              <p className="muted small"><FileText size={13} /> {record.label}</p>
              <p className="small strong">{record.value}</p>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
