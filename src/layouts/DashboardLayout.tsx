import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLeave } from '../contexts/LeaveContext';

const DashboardLayout = () => {
  const { currentUser, logout } = useAuth();
  const { pendingLeaves } = useLeave();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Close mobile menu when navigating or resizing window
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-mint via-sage-light to-peach-light">
      {/* Mobile Header */}
      <div className="md:hidden sidebar-gradient text-black p-3 sm:p-4 flex justify-between items-center shadow-soft">
        <div className="flex items-center">
          <img 
            src="/Images/letter-a.png" 
            alt="AptiLeave Logo" 
            className="w-6 h-6 sm:w-8 sm:h-8 mr-2 object-contain"
          />
          <h1 className="font-logo font-bold text-lg sm:text-xl text-black">AptiLeave</h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-black p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </button>
      </div>
      
      {/* Sidebar Navigation */}
      <aside 
        className={`sidebar-gradient text-black md:w-64 lg:w-72 md:flex md:flex-col md:fixed md:h-full transition-all duration-300 ease-in-out transform shadow-2xl ${
          isMobileMenuOpen ? 'block fixed top-12 sm:top-16 left-0 right-0 bottom-0 z-50' : 'hidden md:block'
        }`}
      >
        <div className="p-4 lg:p-8 border-b border-white/20 hidden md:flex items-center">
          <img 
            src="/Images/letter-a.png" 
            alt="AptiLeave Logo" 
            className="w-10 h-10 mr-3 object-contain"
          />
          <h1 className="font-logo font-bold text-2xl text-black">
            AptiLeave
          </h1>
        </div>
        
        <nav className="flex-1 py-4 lg:py-8">
          <ul className="space-y-2 lg:space-y-3 px-3 lg:px-6">
            <li>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => 
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fas fa-home text-lg lg:text-xl text-black"></i>
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/apply-leave" 
                className={({ isActive }) => 
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fas fa-plus-circle text-lg lg:text-xl text-black"></i>
                <span>Apply Leave</span>
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/leave-history" 
                className={({ isActive }) => 
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fas fa-history text-lg lg:text-xl text-black"></i>
                <span>Leave History</span>
              </NavLink>
            </li>
            {currentUser?.role === 'manager' && (
              <li className="relative">
                <NavLink 
                  to="/manage-leaves" 
                  className={({ isActive }) => 
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <i className="fas fa-tasks text-lg lg:text-xl text-black"></i>
                  <span>Manage Leaves</span>
                  {pendingLeaves.length > 0 && (
                    <span className="notification-dot"></span>
                  )}
                </NavLink>
              </li>
            )}
          </ul>
        </nav>
        
        <div className="p-3 lg:p-6 border-t border-white/20 mt-auto">
          <div className="mb-6 glass-effect rounded-2xl p-4">
            <div className="flex items-center mb-2">
              <div className="w-10 h-10 bg-gradient-to-r from-peach to-coral rounded-full flex items-center justify-center mr-3">
                <i className="fas fa-user text-black"></i>
              </div>
              <div>
                <p className="font-semibold text-black text-sm">{currentUser?.name}</p>
                <p className="text-xs text-black/70 capitalize flex items-center">
                  <i className="fas fa-circle text-black mr-1 text-xs"></i>
                  {currentUser?.role}
                </p>
              </div>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full py-3 px-4 text-black/80 hover:text-black hover:bg-white/10 rounded-2xl transition-all duration-300 group"
          >
            <i className="fas fa-sign-out-alt text-lg group-hover:scale-110 transition-transform text-black"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 md:ml-64 lg:ml-72 p-3 sm:p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;