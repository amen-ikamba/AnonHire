import React, { useState } from 'react';
import { User, Shield, Search} from 'lucide-react';
import CandidateCard from './CandidateCard';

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

const RecruiterDashboard = ({ onNavigate, candidates, onRevealRequest }: { 
  onNavigate: (page: string) => void, 
  candidates: CandidateProfile[], 
  onRevealRequest: (id: string) => void 
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCandidates = candidates.filter(candidate =>
    candidate.skills.some(skill =>
      skill.toLowerCase().includes(searchTerm.toLowerCase())
    ) ||
    candidate.experienceYears.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center space-x-3 text-white hover:text-purple-300 transition-colors"
          >
            <Shield className="h-8 w-8 text-purple-400" />
            <span className="text-xl font-bold">AnonHire</span>
          </button>
          <button
            onClick={() => onNavigate('jobseeker')}
            className="text-purple-300 hover:text-white"
          >
            ← Add as Job Seeker
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Anonymous Candidate Pool</h2>
          <p className="text-purple-300 mb-6">
            Browse candidates based on skills and experience. Personal information revealed only when they choose to share.
          </p>
          
          {/* Search */}
          <div className="max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by skills or experience..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Candidate Cards */}
        {filteredCandidates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCandidates.map((candidate) => (
              <CandidateCard 
                key={candidate.id} 
                candidate={candidate} 
                onRevealRequest={onRevealRequest}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <User className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {candidates.length === 0 ? 'No candidates yet' : 'No matches found'}
            </h3>
            <p className="text-gray-400 mb-6">
              {candidates.length === 0 
                ? 'Be the first to create an anonymous profile!' 
                : 'Try adjusting your search terms.'
              }
            </p>
            {candidates.length === 0 && (
              <button
                onClick={() => onNavigate('jobseeker')}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Create First Profile
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default RecruiterDashboard;