import { Link } from 'react-router-dom';
import { Users, Building2, Briefcase, Search, Shield, Zap, BarChart3, MessageSquare, CheckCircle, Monitor, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const stats = [
  { num: '50K+', label: 'Students', icon: Users },
  { num: '500+', label: 'Companies', icon: Building2 },
  { num: '2K+', label: 'Opportunities', icon: Briefcase }
];

const features = [
  { icon: Search, title: 'Smart Search', desc: 'AI-powered job matching to find the perfect opportunity for your skills.', color: 'from-blue-500 to-blue-600' },
  { icon: Shield, title: 'Verified Companies', desc: 'All companies are verified to ensure authentic and safe opportunities.', color: 'from-purple-500 to-purple-600' },
  { icon: Zap, title: 'Instant Apply', desc: 'One-click application process to save time and increase your chances.', color: 'from-pink-500 to-pink-600' },
  { icon: BarChart3, title: 'Career Insights', desc: 'Get personalized recommendations and career growth insights.', color: 'from-cyan-500 to-cyan-600' }
];

const impactStats = [
  { num: '95%', label: 'Placement Rate' },
  { num: '48h', label: 'Avg. Response Time' },
  { num: '4.9', label: 'User Rating' },
  { num: '24/7', label: 'Support Available' }
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)' }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center" style={{ boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)' }}>
                <span className="text-white font-bold text-xl">J</span>
              </div>
              <span className="text-xl font-bold" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>JobConnect</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/login" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Login</Link>
              <Link to="/register" className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-medium hover:opacity-90 transition-opacity" style={{ boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)' }}>Register</Link>
            </div>
            
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
          
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-4">
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
                <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
                <div className="flex flex-col space-y-2 pt-4 border-t border-gray-700">
                  <Link to="/login" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Login</Link>
                  <Link to="/register" className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-medium hover:opacity-90 transition-opacity">Register</Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
                Launch Your Career with
                <span style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}> JobConnect</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed">
                Connect with top companies, discover internships, and land your dream job. The ultimate platform for students to kickstart their professional journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-lg hover:opacity-90 transition-all text-white text-center" style={{ boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)' }}>
                  Get Started Free
                </Link>
                <a href="#features" className="px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all text-center text-white border border-white/20">
                  Learn More
                </a>
              </div>
            </div>
            
            <div className="relative" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <div className="rounded-3xl p-8 relative overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)' }}></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <img src="/hero-image.png" alt="Student at computer" className="w-48 h-48 md:w-64 md:h-64 rounded-2xl object-cover" style={{ boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)' }} onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }} />
                    <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl flex items-center justify-center hidden" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)' }}>
                      <Monitor className="w-24 h-24 md:w-32 md:h-32 text-blue-400" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-300 text-sm md:text-base">Students exploring opportunities</p>
                    <p className="text-gray-500 text-xs mt-2">Real-time job matching platform</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 rounded-2xl p-4" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)', animation: 'float 6s ease-in-out infinite', animationDelay: '2s' }}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold">50K+</p>
                    <p className="text-gray-400 text-xs">Students</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 rounded-2xl p-4" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)', animation: 'float 6s ease-in-out infinite', animationDelay: '4s' }}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold">500+</p>
                    <p className="text-gray-400 text-xs">Companies</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
              Why Choose <span style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>JobConnect</span>?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover the features that make us the preferred choice for students and companies alike.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="rounded-2xl p-6 hover:scale-105 transition-all" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl p-8 md:p-12" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Our Impact in <span style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Numbers</span>
              </h2>
              <p className="text-gray-400 text-lg">Join thousands of students who have found their dream careers through JobConnect</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {impactStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-4xl md:text-5xl font-bold mb-2" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{stat.num}</h3>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
            Ready to Start Your <span style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Career Journey</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Join thousands of students who have already found their dream opportunities. Sign up now and take the first step towards your future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-lg hover:opacity-90 transition-all text-white" style={{ boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)' }}>
              Create Free Account
            </Link>
            <a href="#contact" className="px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all text-white border border-white/20">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800" style={{ background: '#0A1628' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">J</span>
                </div>
                <span className="text-xl font-bold" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>JobConnect</span>
              </div>
              <p className="text-gray-400 text-sm">Connecting students with their dream careers since 2026.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Platform</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Browse Jobs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Companies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Internships</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career Advice</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 JobConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in {
          animation: fadeIn 1s ease-out;
        }
      `}</style>
    </div>
  );
}
