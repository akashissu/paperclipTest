import { Bell, Mail, Phone, ShieldPlus } from 'lucide-react';
import { profile } from '../../data/patient-portal-data';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

export function ProfileSettings() {
  return (
    <section>
      <div className="section-head"><h2>Profile Settings</h2></div>
      <Card>
        <div className="profile-row">
          <Avatar initials={profile.initials} />
          <div>
            <p className="strong">{profile.name}</p>
            <p className="muted small"><Mail size={13} /> {profile.email}</p>
            <p className="muted small"><Phone size={13} /> {profile.phone}</p>
          </div>
        </div>
        <p className="muted small">Insurance: {profile.insuranceProvider}</p>
        <p className="muted small">Preferred pharmacy: {profile.preferredPharmacy}</p>
        <div className="actions-row">
          <Button className="compact ghost"><Bell size={13} /> Notification prefs</Button>
          <Button className="compact"><ShieldPlus size={13} /> Security</Button>
        </div>
      </Card>
    </section>
  );
}
