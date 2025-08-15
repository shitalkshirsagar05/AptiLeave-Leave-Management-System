import { useState } from 'react';
import { useLeave } from '../contexts/LeaveContext';
import { format } from 'date-fns';
import { LeaveStatus, LeaveType } from '../types';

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

const LeaveHistory = () => {
  const { userLeaves } = useLeave();
  const [filters, setFilters] = useState({
    type: '' as LeaveType | '',
    status: '' as LeaveStatus | '',
    year: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  
  // Get unique years from leave dates
  const years = [...new Set(userLeaves.map(leave => new Date(leave.startDate).getFullYear()))];
  
  // Filter leaves
  const filteredLeaves = userLeaves.filter(leave => {
    const yearMatch = !filters.year || new Date(leave.startDate).getFullYear().toString() === filters.year;
    const typeMatch = !filters.type || leave.type === filters.type;
    const statusMatch = !filters.status || leave.status === filters.status;
    
    return yearMatch && typeMatch && statusMatch;
  });
  
  // Sort leaves by date (newest first)
  const sortedLeaves = [...filteredLeaves].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  const clearFilters = () => {
    setFilters({
      type: '',
      status: '',
      year: '',
    });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 gap-4">
        <div className="animate-fade-in">
          <div className="flex items-center mb-2">
            <i className="fas fa-history text-2xl sm:text-3xl text-black mr-2 sm:mr-3 animate-pulse-soft"></i>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">Leave History</h1>
          </div>
          <p className="text-black text-sm sm:text-base flex items-center">
            <i className="fas fa-chart-line text-black mr-2"></i>
            View and track all your leave requests
          </p>
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 btn btn-outline w-full sm:w-auto"
        >
          <i className="fas fa-filter text-black"></i>
          <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
        </button>
      </div>
      
      {/* Filters */}
      {showFilters && (
        <div className="card mb-6 animate-slide-in">
          <div className="flex items-center mb-3 sm:mb-4">
            <i className="fas fa-sliders-h text-black mr-2"></i>
            <h3 className="font-semibold text-black text-sm sm:text-base">Filter Options</h3>
          </div>
          <div className="responsive-flex">
            <div className="flex-1">
              <label htmlFor="type" className="form-label">
                <i className="fas fa-tag mr-2 text-black"></i>Leave Type
              </label>
              <select
                id="type"
                name="type"
                className="form-input"
                value={filters.type}
                onChange={handleFilterChange}
              >
                <option value="">All Types</option>
                <option value="casual">Casual Leave</option>
                <option value="sick">Sick Leave</option>
                <option value="annual">Annual Leave</option>
                <option value="maternity">Maternity Leave</option>
                <option value="paternity">Paternity Leave</option>
                <option value="unpaid">Unpaid Leave</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="flex-1">
              <label htmlFor="status" className="form-label">
                <i className="fas fa-info-circle mr-2 text-black"></i>Status
              </label>
              <select
                id="status"
                name="status"
                className="form-input"
                value={filters.status}
                onChange={handleFilterChange}
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            
            <div className="flex-1">
              <label htmlFor="year" className="form-label">
                <i className="fas fa-calendar mr-2 text-black"></i>Year
              </label>
              <select
                id="year"
                name="year"
                className="form-input"
                value={filters.year}
                onChange={handleFilterChange}
              >
                <option value="">All Years</option>
                {years.map(year => (
                  <option key={year} value={year.toString()}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <button
                onClick={clearFilters}
                className="btn btn-outline h-[42px] w-full sm:w-auto"
              >
                <i className="fas fa-times mr-2 text-black"></i>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Leave List */}
      <div className="card">
        {sortedLeaves.length > 0 ? (
          <>
            <div className="table-container hidden sm:block">
            <table className="table">
              <thead className="table-header">
                <tr>
                  <th className="table-header-cell">
                    <i className="fas fa-tag mr-2 text-black"></i>Leave Type
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-calendar-alt mr-2 text-black"></i>Duration
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-comment mr-2 text-black"></i>Reason
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-info-circle mr-2 text-black"></i>Status
                  </th>
                  <th className="table-header-cell">
                    <i className="fas fa-clock mr-2 text-black"></i>Applied On
                  </th>
                </tr>
              </thead>
              <tbody className="table-body">
                {sortedLeaves.map(leave => (
                  <tr key={leave.id} className="table-row">
                    <td className="table-cell">
                      <span className="capitalize flex items-center">
                        <i className="fas fa-circle text-black mr-2 text-xs"></i>
                        {leave.type}
                      </span>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center">
                        <i className="fas fa-calendar-day text-black mr-2"></i>
                        {format(new Date(leave.startDate), 'MMM dd, yyyy')} - {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                      </div>
                    </td>
                    <td className="table-cell max-w-xs truncate" title={leave.reason}>
                      <div className="flex items-center">
                        <i className="fas fa-quote-left text-black mr-2 text-xs"></i>
                        {leave.reason}
                      </div>
                    </td>
                    <td className="table-cell">
                      <StatusBadge status={leave.status} />
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center">
                        <i className="fas fa-calendar-plus text-black mr-2"></i>
                        {format(new Date(leave.createdAt), 'MMM dd, yyyy')}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Mobile Card View */}
          <div className="sm:hidden space-y-4">
            {sortedLeaves.map(leave => (
              <div key={leave.id} className="mobile-card">
                <div className="mobile-card-header">
                  <div>
                    <p className="font-semibold text-black text-sm capitalize">{leave.type} Leave</p>
                    <p className="text-xs text-black">Applied: {format(new Date(leave.createdAt), 'MMM dd, yyyy')}</p>
                  </div>
                  <StatusBadge status={leave.status} />
                </div>
                
                <div className="mobile-card-content">
                  <div className="mobile-card-row">
                    <span className="mobile-card-label">
                      <i className="fas fa-calendar-day text-black mr-1"></i>
                      Duration:
                    </span>
                    <span className="mobile-card-value text-xs">
                      {format(new Date(leave.startDate), 'MMM dd')} - {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  
                  <div className="mobile-card-row">
                    <span className="mobile-card-label">
                      <i className="fas fa-quote-left text-black mr-1"></i>
                      Reason:
                    </span>
                  </div>
                  <p className="text-xs text-black bg-mint/10 p-2 rounded-lg mt-1">
                    {leave.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
          </>
        ) : (
          <div className="py-8 sm:py-12 text-center">
            <i className="fas fa-calendar-times text-4xl sm:text-6xl text-neutral-300 mb-4"></i>
            <h3 className="text-base sm:text-lg font-medium text-black mb-1">No leave history found</h3>
            <p className="text-black text-sm sm:text-base flex items-center justify-center">
              <i className="fas fa-info-circle mr-2 text-black"></i>
              {Object.values(filters).some(v => v) 
                ? 'Try changing your filters or apply for a new leave' 
                : 'Apply for a leave to see your history here'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveHistory;