import { useState } from 'react';
import LandingPage from '../components/Hero';
import JobseekerForm from '../components/JobseekerForm';
import RecruiterDashboard from '../components/RecruiterDashboard';

// Types
interface CandidateProfile {
  id: string;
  skills: string[];
  experienceYears: string;
  projects: string[];
  education: string;
  isRevealed: boolean;
  revealedInfo?: {
    name: string;
    email: string;
    github?: string;
  };
}

const AnonymousHire = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [candidates, setCandidates] = useState<CandidateProfile[]>([]);

  const handleJobseekerSubmit = (formData: any) => {
    const newCandidate: CandidateProfile = {
      id: Date.now().toString(),
      skills: formData.skills.split(',').map((s: string) => s.trim()),
      experienceYears: formData.experienceYears,
      projects: formData.projects.split(',').map((p: string) => p.trim()),
      education: formData.education,
      isRevealed: false,
      revealedInfo: {
        name: formData.name,
        email: formData.email,
        github: formData.github,
      },
    };
    
    setCandidates(prev => [...prev, newCandidate]);
  };

  const handleRevealRequest = (candidateId: string) => {
    // In real app, this would trigger a notification to the job seeker
    // For demo, we'll auto-reveal after a short delay
    setTimeout(() => {
      setCandidates(prev =>
        prev.map(candidate =>
          candidate.id === candidateId
            ? { ...candidate, isRevealed: true }
            : candidate
        )
      );
    }, 1000);
  };

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onNavigate={setCurrentPage} />
      )}
      {currentPage === 'jobseeker' && (
        <JobseekerForm 
          onNavigate={setCurrentPage} 
          onSubmit={handleJobseekerSubmit}
        />
      )}
      {currentPage === 'recruiter' && (
        <RecruiterDashboard 
          onNavigate={setCurrentPage}
          candidates={candidates}
          onRevealRequest={handleRevealRequest}
        />
      )}
    </>
  );
};

export default AnonymousHire;