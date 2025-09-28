import { User, Briefcase, Shield, ArrowRight, CheckCircle } from 'lucide-react';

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

// Components
const LandingPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center animate-fade-in">
      <div className="max-w-4xl mx-auto text-center px-6">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-16 w-16 text-purple-400 mr-4 animate-pulse" />
            <div className="text-left">
              <h1 className="text-5xl font-bold text-white mb-2">AnonHire</h1>
              <p className="text-xl text-purple-300">Privacy-first job applications on Midnight</p>
            </div>
          </div>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Remove bias from hiring. Candidates submit anonymous profiles, 
            recruiters evaluate skills first, identities revealed only when chosen.
          </p>

          <div className="flex items-center justify-center space-x-8 mb-12">
            <div className="flex items-center text-green-400">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Zero-knowledge privacy</span>
            </div>
            <div className="flex items-center text-green-400">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Bias-free evaluation</span>
            </div>
            <div className="flex items-center text-green-400">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Candidate control</span>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
          <button
            onClick={() => onNavigate('jobseeker')}
            className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-xl shadow-purple-500/25 flex items-center justify-center transform hover:scale-105"
          >
            <User className="w-6 h-6 mr-3" />
            For Job Seekers
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => onNavigate('recruiter')}
            className="group bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-xl shadow-blue-500/25 flex items-center justify-center transform hover:scale-105"
          >
            <Briefcase className="w-6 h-6 mr-3" />
            For Recruiters
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Demo Flow */}
        <div className="mt-16 glass rounded-2xl p-8 border border-purple-500/20">
          <h3 className="text-2xl font-bold text-white mb-6">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">1</span>
              </div>
              <h4 className="text-white font-semibold mb-2">Submit Anonymous Profile</h4>
              <p className="text-gray-400 text-sm">Job seekers submit skills & experience. Personal details encrypted.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">2</span>
              </div>
              <h4 className="text-white font-semibold mb-2">Evaluate Skills First</h4>
              <p className="text-gray-400 text-sm">Recruiters browse anonymous candidates, focus on qualifications.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">3</span>
              </div>
              <h4 className="text-white font-semibold mb-2">Reveal When Ready</h4>
              <p className="text-gray-400 text-sm">Candidates choose when to reveal identity to interested recruiters.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;