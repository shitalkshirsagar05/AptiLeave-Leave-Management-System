import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AuthLayout = () => {
  const { currentUser } = useAuth();
  
  // Redirect to dashboard if already authenticated
  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-sage-light to-peach-light flex flex-col md:flex-row relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-mint/30 to-sage/30 rounded-full blur-xl floating-element"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-peach/30 to-coral/30 rounded-full blur-xl floating-element" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-gradient-to-br from-coral/30 to-mint/30 rounded-full blur-xl floating-element" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Left Side - Brand */}
      <div className="sidebar-gradient text-black md:w-1/3 lg:w-2/5 p-8 md:p-12 flex flex-col relative">
        <div className="mb-12 flex items-center animate-slide-in">
          <img 
            src="/Images/letter-a.png" 
            alt="AptiLeave Logo" 
            className="w-12 h-12 mr-4 object-contain"
          />
          <h1 className="text-4xl font-logo font-bold text-black">
            AptiLeave
          </h1>
        </div>
        
        <div className="hidden md:block animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-bold mb-6 text-black">
            Smart Leave Management
          </h2>
          <p className="text-black/90 mb-8 text-lg leading-relaxed">
            Experience the future of leave management with our intuitive, employee-friendly platform designed for modern workplaces.
          </p>
          
          <div className="space-y-6 text-black/80">
            <div className="flex items-start group">
              <div className="mr-4 mt-1">
                <i className="fas fa-check-circle text-black group-hover:scale-125 transition-transform duration-300"></i>
              </div>
              <p className="group-hover:text-black transition-colors duration-300">
                One-click leave applications with smart validation
              </p>
            </div>
            <div className="flex items-start group">
              <div className="mr-4 mt-1">
                <i className="fas fa-chart-line text-black group-hover:scale-125 transition-transform duration-300"></i>
              </div>
              <p className="group-hover:text-black transition-colors duration-300">
                Real-time leave balance tracking and insights
              </p>
            </div>
            <div className="flex items-start group">
              <div className="mr-4 mt-1">
                <i className="fas fa-mobile-alt text-black group-hover:scale-125 transition-transform duration-300"></i>
              </div>
              <p className="group-hover:text-black transition-colors duration-300">
                Mobile-first design for on-the-go access
              </p>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-8 right-8 opacity-20">
          <div className="w-24 h-24 border-2 border-black/30 rounded-full"></div>
          <div className="w-16 h-16 border-2 border-black/20 rounded-full absolute top-4 left-4"></div>
        </div>
      </div>
      
      {/* Right Side - Auth Forms */}
      <div className="flex-1 p-6 md:p-12 flex items-center justify-center relative">
        <div className="w-full max-w-md animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="glass-effect rounded-3xl p-8 shadow-card-hover">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;