import React from 'react';
import { StudentCards, AttendanceStats, ClassSchedules, TeacherPanel, AssignmentsSection, AnnouncementsBoard, ProfileArea } from './components';

const Dashboard = () => {
  return (
    <div>
      <header>School Management Dashboard</header>
      <StudentCards />
      <AttendanceStats />
      <ClassSchedules />
      <TeacherPanel />
      <AssignmentsSection />
      <AnnouncementsBoard />
      <ProfileArea />
    </div>
  );
};

export default Dashboard;
