import { PortalLayout } from './components/layout/portal-layout';
import { TopHeader } from './components/layout/top-header';
import { AppointmentCards } from './components/appointments/appointment-cards';
import { DoctorMessages } from './components/messages/doctor-messages';
import { LabResultsSection } from './components/labs/lab-results-section';
import { MedicalRecordsSummary } from './components/records/medical-records-summary';
import { PrescriptionPanel } from './components/prescriptions/prescription-panel';
import { ProfileSettings } from './components/profile/profile-settings';

export default function App() {
  return (
    <PortalLayout>
      <TopHeader />
      <div className="content-grid">
        <section className="main-column">
          <AppointmentCards />
          <DoctorMessages />
          <LabResultsSection />
        </section>
        <aside className="side-column">
          <MedicalRecordsSummary />
          <PrescriptionPanel />
          <ProfileSettings />
        </aside>
      </div>
    </PortalLayout>
  );
}
