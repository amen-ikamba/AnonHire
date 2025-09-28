import React, { useState } from 'react';
import { User, Eye } from 'lucide-react';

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

const CandidateCard = ({ candidate, onRevealRequest }: { candidate: CandidateProfile, onRevealRequest: (id: string) => void }) => {
  return (
    <div className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all">
      <div className="flex justify-between items-start mb-6">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-12 h-12 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-white" />
        </div>
        <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
          Anonymous
        </span>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="text-gray-300 text-sm font-medium mb-2">Experience</h4>
          <p className="text-white text-lg font-semibold">{candidate.experienceYears}</p>
        </div>
        
        <div>
          <h4 className="text-gray-300 text-sm font-medium mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.slice(0, 4).map((skill, idx) => (
              <span key={idx} className="text-sm bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                {skill}
              </span>
            ))}
            {candidate.skills.length > 4 && (
              <span className="text-sm bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full">
                +{candidate.skills.length - 4} more
              </span>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-gray-300 text-sm font-medium mb-2">Key Projects</h4>
          <div className="space-y-1">
            {candidate.projects.slice(0, 2).map((project, idx) => (
              <p key={idx} className="text-white text-sm">• {project}</p>
            ))}
          </div>
        </div>

        {candidate.education && (
          <div>
            <h4 className="text-gray-300 text-sm font-medium mb-2">Education</h4>
            <p className="text-white">{candidate.education}</p>
          </div>
        )}
      </div>

      {candidate.isRevealed && candidate.revealedInfo ? (
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-4">
          <h4 className="text-green-400 font-semibold mb-3">Contact Information Revealed</h4>
          <div className="space-y-2">
            <p className="text-white"><span className="text-gray-300">Name:</span> {candidate.revealedInfo.name}</p>
            <p className="text-white"><span className="text-gray-300">Email:</span> {candidate.revealedInfo.email}</p>
            {candidate.revealedInfo.github && (
              <p className="text-white">
                <span className="text-gray-300">GitHub:</span> 
                <a href={candidate.revealedInfo.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline ml-1">
                  {candidate.revealedInfo.github}
                </a>
              </p>
            )}
          </div>
        </div>
      ) : (
        <button
          onClick={() => onRevealRequest(candidate.id)}
          className="w-full bg-purple-600/20 border border-purple-500/40 text-purple-300 py-3 rounded-lg font-medium hover:bg-purple-600/30 transition-all flex items-center justify-center"
        >
          <Eye className="w-4 h-4 mr-2" />
          Request Identity Reveal
        </button>
      )}
    </div>
  );
};

export default CandidateCard;