import React from 'react';
import { CandidateCards, InterviewSchedule, JobOpeningTable, RecruiterNotesPanel, ApplicationPipeline, AnalyticsCards } from './components';

const RecruitmentDashboard = () => {
  return (
    <div>
      <header>Recruitment and Hiring Dashboard</header>
      <CandidateCards />
      <InterviewSchedule />
      <JobOpeningTable />
      <RecruiterNotesPanel />
      <ApplicationPipeline />
      <AnalyticsCards />
    </div>
  );
};

export default RecruitmentDashboard;
