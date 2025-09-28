import React, { useState } from 'react';
import {Shield, Globe } from 'lucide-react';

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

const JobseekerForm = ({ onNavigate, onSubmit }: { onNavigate: (page: string) => void, onSubmit: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    // Visible fields
    skills: '',
    experienceYears: '',
    projects: '',
    education: '',
    // Hidden fields
    name: '',
    email: '',
    github: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onNavigate('recruiter'); // Auto-navigate to see result
  };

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
            onClick={() => onNavigate('recruiter')}
            className="text-purple-300 hover:text-white"
          >
            View as Recruiter →
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-purple-500/20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Create Your Anonymous Profile</h2>
            <p className="text-purple-300">
              Your skills are visible to recruiters. Personal details stay encrypted until you choose to reveal them.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Public/Visible Section */}
            <div className="bg-green-500/10 rounded-xl p-6 border border-green-500/20">
              <h3 className="text-green-400 font-semibold mb-4 flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Visible to Recruiters (Anonymous)
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Skills *</label>
                  <input
                    type="text"
                    placeholder="React, TypeScript, Node.js, Python, AWS..."
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Years of Experience *</label>
                  <select
                    value={formData.experienceYears}
                    onChange={(e) => setFormData({...formData, experienceYears: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white focus:border-green-500 focus:outline-none"
                    required
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1 years">0-1 years (Entry level)</option>
                    <option value="2-3 years">2-3 years (Junior)</option>
                    <option value="4-6 years">4-6 years (Mid-level)</option>
                    <option value="7+ years">7+ years (Senior)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Key Projects *</label>
                  <textarea
                    placeholder="E-commerce platform with React, ML recommendation system, Mobile app with 10k+ users..."
                    value={formData.projects}
                    onChange={(e) => setFormData({...formData, projects: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Education</label>
                  <input
                    type="text"
                    placeholder="Bachelor's in Computer Science, Self-taught, Bootcamp..."
                    value={formData.education}
                    onChange={(e) => setFormData({...formData, education: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Private/Hidden Section */}
            <div className="bg-red-500/10 rounded-xl p-6 border border-red-500/20">
              <h3 className="text-red-400 font-semibold mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Private Information (Encrypted)
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">GitHub Profile (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://github.com/yourusername"
                    value={formData.github}
                    onChange={(e) => setFormData({...formData, github: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <p className="text-yellow-300 text-sm">
                  🔒 This information is encrypted and only revealed when you choose to share it with recruiters.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-xl shadow-purple-500/25"
            >
              Create Anonymous Profile
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default JobseekerForm;