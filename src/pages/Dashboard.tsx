import { useLeave } from '../contexts/LeaveContext';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import { LeaveStatus } from '../types';

// Status Badge Component
const StatusBadge = ({ status }: { status: LeaveStatus }) => {
  const statusConfig = {
    pending: { class: 'badge-warning', icon: 'fa-clock', text: 'Pending' },
    approved: { class: 'badge-success', icon: 'fa-check-circle', text: 'Approved' },
    rejected: { class: 'badge-danger', icon: 'fa-times-circle', text: 'Rejected' },
  };
  
  const config = statusConfig[status];
  
  return (
    <span className={`badge ${config.class} flex items-center`}>
      <i className={`fas ${config.icon} mr-1 text-black`}></i>
      {config.text}
    </span>
  );
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { userLeaves, statistics, pendingLeaves, updateLeaveStatus } = useLeave();
  
  // Get recent leaves (last 5)
  const recentLeaves = [...userLeaves]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
    
  // For managers, get pending leaves that need review
  const leavesNeedingReview = currentUser?.role === 'manager' 
    ? pendingLeaves.slice(0, 5) 
    : [];
  
  const handleUpdateStatus = async (leaveId: string, status: LeaveStatus) => {
    try {
      await updateLeaveStatus(leaveId, status);
    } catch (error) {
      console.error('Failed to update leave status:', error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="animate-fade-in">
        <div className="flex items-center mb-4">
          <i className="fas fa-sun text-2xl sm:text-3xl text-black mr-2 sm:mr-3 animate-pulse-soft"></i>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">
            Welcome back, {currentUser?.name}!
          </h1>
        </div>
        <p className="text-black text-sm sm:text-base lg:text-lg flex items-center">
          <i className="fas fa-calendar-check text-black mr-2"></i>
          Here's your leave management overview for today
        </p>
      </div>
      
      {/* Stats Cards */}
      <div className="responsive-grid">
        <div className="stat-card stat-card-mint animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-black">Total Leaves</h3>
            <i className="fas fa-calendar-alt text-2xl sm:text-3xl text-black"></i>
          </div>
          <div className="flex items-end">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">{statistics.total}</span>
            <i className="fas fa-chart-line text-sm sm:text-base lg:text-lg ml-2 text-black"></i>
          </div>
        </div>
        
        <div className="stat-card stat-card-peach animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-black">Pending</h3>
            <i className="fas fa-clock text-2xl sm:text-3xl text-black"></i>
          </div>
          <div className="flex items-end">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">{statistics.pending}</span>
            <i className="fas fa-hourglass-half text-sm sm:text-base lg:text-lg ml-2 text-black"></i>
          </div>
        </div>
        
        <div className="stat-card stat-card-sage animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-black">Approved</h3>
            <i className="fas fa-check-circle text-2xl sm:text-3xl text-black"></i>
          </div>
          <div className="flex items-end">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">{statistics.approved}</span>
            <i className="fas fa-thumbs-up text-sm sm:text-base lg:text-lg ml-2 text-black"></i>
          </div>
        </div>

        {currentUser?.role === 'manager' && (
          <div className="stat-card stat-card-coral animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-black">Team Requests</h3>
              <i className="fas fa-users text-2xl sm:text-3xl text-black"></i>
            </div>
            <div className="flex items-end">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">{pendingLeaves.length}</span>
              <i className="fas fa-user-friends text-sm sm:text-base lg:text-lg ml-2 text-black"></i>
            </div>
          </div>
        )}
      </div>
      
      {/* Recent Leaves */}
      <div className="card animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <i className="fas fa-history text-xl sm:text-2xl text-black mr-2 sm:mr-3"></i>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-black">Recent Leave Requests</h2>
          </div>
          <div className="w-8 sm:w-12 h-1 bg-gradient-to-r from-mint to-sage rounded-full"></div>
        </div>
        
        {recentLeaves.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead className="table-header">
                <tr>
                  <th className="table-header-cell mobile-hidden">
                    <i className="fas fa-tag mr-2 text-black"></i>Leave Type
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-calendar-day mr-2 text-black"></i>From
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-calendar-day mr-2 text-black"></i>To
                  </th>
                  <th className="table-header-cell mobile-hidden">
                    <i className="fas fa-info-circle mr-2 text-black"></i>Status
                  </th>
                </tr>
              </thead>
              <tbody className="table-body">
                {recentLeaves.map((leave, index) => (
                  <tr key={leave.id} className="table-row animate-fade-in" style={{ animationDelay: `${0.6 + index * 0.1}s` }}>
                    <td className="table-cell mobile-hidden">
                      <span className="capitalize font-medium flex items-center">
                        <i className="fas fa-circle text-black mr-2 text-xs"></i>
                        {leave.type}
                      </span>
                    </td>
                    <td className="table-cell">
                      {format(new Date(leave.startDate), 'MMM dd, yyyy')}
                    </td>
                    <td className="table-cell">
                      {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                    </td>
                    <td className="table-cell mobile-hidden">
                      <StatusBadge status={leave.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <i className="fas fa-calendar-plus text-6xl text-neutral-300 mb-4"></i>
            <p className="text-black text-lg">
              No leave requests found. Apply for a leave to see it here.
            </p>
          </div>
        )}
      </div>
      
      {/* For Managers: Leaves Needing Review */}
      {currentUser?.role === 'manager' && leavesNeedingReview.length > 0 && (
        <div className="card animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <i className="fas fa-clipboard-check text-xl sm:text-2xl text-black mr-2 sm:mr-3"></i>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-black">Leaves Needing Review</h2>
            </div>
            <div className="w-8 sm:w-12 h-1 bg-gradient-to-r from-coral to-peach rounded-full"></div>
          </div>
          
          <div className="table-container">
            <table className="table">
              <thead className="table-header">
                <tr>
                  <th className="table-header-cell">
                    <i className="fas fa-user mr-2 text-black"></i>Employee
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-tag mr-2 text-black"></i>Leave Type
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-calendar-alt mr-2 text-black"></i>Duration
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-cogs mr-2 text-black"></i>Actions
                  </th>
                </tr>
              </thead>
              <tbody className="table-body">
                {leavesNeedingReview.map((leave, index) => (
                  <tr key={leave.id} className="table-row animate-fade-in" style={{ animationDelay: `${0.8 + index * 0.1}s` }}>
                    <td className="table-cell">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-mint to-sage rounded-full flex items-center justify-center mr-3">
                          <i className="fas fa-user text-black text-sm"></i>
                        </div>
                        <span className="font-semibold text-black">{leave.employeeName}</span>
                      </div>
                    </td>
                    <td className="table-cell capitalize text-black">{leave.type}</td>
                    <td className="table-cell text-black">
                      {format(new Date(leave.startDate), 'MMM dd')} - {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                    </td>
                    <td className="table-cell">
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => handleUpdateStatus(leave.id, 'approved')}
                          className="p-2 rounded-xl bg-gradient-to-r from-sage/20 to-sage/30 text-black hover:from-sage/30 hover:to-sage/40 transition-all duration-300 hover:scale-110 shadow-soft"
                          title="Approve"
                        >
                          <i className="fas fa-check text-black"></i>
                        </button>
                        <button 
                          onClick={() => handleUpdateStatus(leave.id, 'rejected')}
                          className="p-2 rounded-xl bg-gradient-to-r from-coral/20 to-coral/30 text-black hover:from-coral/30 hover:to-coral/40 transition-all duration-300 hover:scale-110 shadow-soft"
                          title="Reject"
                        >
                          <i className="fas fa-times text-black"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;