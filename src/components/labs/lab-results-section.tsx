import { FlaskConical } from 'lucide-react';
import { labResults } from '../../data/patient-portal-data';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

function toneForStatus(status: string): 'success' | 'warning' | 'neutral' {
  if (status === 'Normal') return 'success';
  if (status === 'Attention') return 'warning';
  return 'neutral';
}

export function LabResultsSection() {
  return (
    <section>
      <div className="section-head"><h2>Lab Results</h2></div>
      <div className="stack-grid">
        {labResults.map((result) => (
          <Card key={result.id}>
            <div className="row-between">
              <h3><FlaskConical size={15} /> {result.testName}</h3>
              <Badge tone={toneForStatus(result.status)}>{result.status}</Badge>
            </div>
            <p className="small strong">{result.value}</p>
            <p className="muted small">Collected: {result.date}</p>
            <p className="muted small">{result.note}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
