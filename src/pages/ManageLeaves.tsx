import { useState } from 'react';
import { useLeave } from '../contexts/LeaveContext';
import { format } from 'date-fns';
import { LeaveStatus, Leave } from '../types';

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

const ManageLeaves = () => {
  const { leaves, updateLeaveStatus } = useLeave();
  const [selectedLeave, setSelectedLeave] = useState<Leave | null>(null);
  const [comment, setComment] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [statusToUpdate, setStatusToUpdate] = useState<LeaveStatus | null>(null);
  const [filters, setFilters] = useState({
    status: '' as LeaveStatus | '',
    employeeName: '',
  });
  
  // Get unique employee names
  const employeeNames = [...new Set(leaves.map(leave => leave.employeeName))];
  
  // Filter leaves
  const filteredLeaves = leaves.filter(leave => {
    const statusMatch = !filters.status || leave.status === filters.status;
    const nameMatch = !filters.employeeName || leave.employeeName.toLowerCase().includes(filters.employeeName.toLowerCase());
    
    return statusMatch && nameMatch;
  });
  
  // Sort leaves by date (newest first)
  const sortedLeaves = [...filteredLeaves].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  const clearFilters = () => {
    setFilters({
      status: '',
      employeeName: '',
    });
  };
  
  const openCommentModal = (leave: Leave, status: LeaveStatus) => {
    setSelectedLeave(leave);
    setStatusToUpdate(status);
    setComment('');
    setShowModal(true);
  };
  
  const closeModal = () => {
    setShowModal(false);
    setSelectedLeave(null);
    setStatusToUpdate(null);
    setComment('');
  };
  
  const handleQuickAction = async (leaveId: string, status: LeaveStatus) => {
    try {
      await updateLeaveStatus(leaveId, status);
    } catch (error) {
      console.error('Failed to update leave status:', error);
    }
  };
  
  const handleSubmitWithComment = async () => {
    if (!selectedLeave || !statusToUpdate) return;
    
    try {
      await updateLeaveStatus(selectedLeave.id, statusToUpdate, comment);
      closeModal();
    } catch (error) {
      console.error('Failed to update leave status:', error);
    }
  };

  return (
    <div>
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center mb-2 flex-wrap">
          <i className="fas fa-tasks text-2xl sm:text-3xl text-black mr-2 sm:mr-3 animate-pulse-soft"></i>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">Manage Leave Requests</h1>
        </div>
        <p className="text-black text-sm sm:text-base flex items-center">
          <i className="fas fa-clipboard-check text-black mr-2"></i>
          Review and approve employee leave requests
        </p>
      </div>
      
      {/* Filters */}
      <div className="card mb-6">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <i className="fas fa-filter text-black"></i>
          <h3 className="font-medium text-black text-sm sm:text-base">Filter Requests</h3>
        </div>
        
        <div className="responsive-flex">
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
            <label htmlFor="employeeName" className="form-label">
              <i className="fas fa-user mr-2 text-black"></i>Employee Name
            </label>
            <input
              id="employeeName"
              name="employeeName"
              type="text"
              className="form-input"
              value={filters.employeeName}
              onChange={handleFilterChange}
              placeholder="Search by name..."
            />
          </div>
          
          <div className="flex items-end">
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
      
      {/* Leave Requests Table */}
      <div className="card">
        {/* Desktop/Tablet Table View */}
        <div className="hidden md:block overflow-x-auto">
          <div className="min-w-full">
            <table className="w-full divide-y divide-mint/20">
              <thead className="bg-gradient-to-r from-mint/20 to-sage/20">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider">
                    <i className="fas fa-user mr-1 text-black"></i>Employee
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider">
                    <i className="fas fa-tag mr-1 text-black"></i>Type
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider">
                    <i className="fas fa-calendar mr-1 text-black"></i>Duration
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider hidden lg:table-cell">
                    <i className="fas fa-comment mr-1 text-black"></i>Reason
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider">
                    <i className="fas fa-info-circle mr-1 text-black"></i>Status
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider">
                    <i className="fas fa-cogs mr-1 text-black"></i>Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/60 backdrop-blur-sm divide-y divide-mint/10">
                {sortedLeaves.length > 0 ? (
                  sortedLeaves.map(leave => (
                    <tr key={leave.id} className="hover:bg-mint/10 transition-all duration-200">
                      <td className="px-3 py-4 text-sm text-black">
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-gradient-to-r from-mint to-sage rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                            <i className="fas fa-user text-black text-xs"></i>
                          </div>
                          <span className="font-medium text-black truncate">{leave.employeeName}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-black">
                        <span className="capitalize flex items-center">
                          <i className="fas fa-circle text-black mr-1 text-xs"></i>
                          <span className="truncate">{leave.type}</span>
                        </span>
                      </td>
                      <td className="px-3 py-4 text-sm text-black">
                        <div className="flex flex-col">
                          <span className="text-xs">{format(new Date(leave.startDate), 'MMM dd')}</span>
                          <span className="text-xs">to {format(new Date(leave.endDate), 'MMM dd')}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-black hidden lg:table-cell">
                        <div className="max-w-xs truncate" title={leave.reason}>
                          <i className="fas fa-quote-left text-black mr-1 text-xs"></i>
                          {leave.reason}
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-black">
                        <StatusBadge status={leave.status} />
                      </td>
                      <td className="px-3 py-4 text-sm text-black">
                        <div className="flex gap-1">
                          {leave.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleQuickAction(leave.id, 'approved')}
                                className="p-1.5 rounded-lg bg-gradient-to-r from-sage/20 to-sage/30 text-black hover:from-sage/30 hover:to-sage/40 transition-all duration-300"
                                title="Approve"
                              >
                                <i className="fas fa-check text-black text-xs"></i>
                              </button>
                              <button
                                onClick={() => openCommentModal(leave, 'rejected')}
                                className="p-1.5 rounded-lg bg-gradient-to-r from-coral/20 to-coral/30 text-black hover:from-coral/30 hover:to-coral/40 transition-all duration-300"
                                title="Reject"
                              >
                                <i className="fas fa-times text-black text-xs"></i>
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => openCommentModal(leave, leave.status)}
                            className="p-1.5 rounded-lg bg-gradient-to-r from-peach/20 to-peach/30 text-black hover:from-peach/30 hover:to-peach/40 transition-all duration-300"
                            title="Comment"
                          >
                            <i className="fas fa-comment text-black text-xs"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-black">
                      <i className="fas fa-inbox text-4xl mb-2 block text-black"></i>
                      No leave requests found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Mobile Card View */}
        <div className="md:hidden">
          {sortedLeaves.length > 0 ? (
            <div className="space-y-4">
              {sortedLeaves.map(leave => (
                <div key={leave.id} className="mobile-card">
                  <div className="mobile-card-header">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-mint to-sage rounded-full flex items-center justify-center mr-3">
                        <i className="fas fa-user text-black text-sm"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-black text-sm">{leave.employeeName}</p>
                        <p className="text-xs text-black capitalize">{leave.type} Leave</p>
                      </div>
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
                    <p className="text-xs text-black bg-mint/10 p-2 rounded-lg mt-1 mb-3">
                      {leave.reason}
                    </p>
                    
                    {leave.status === 'pending' && (
                      <div className="flex gap-2 pt-2 border-t border-mint/20">
                        <button
                          onClick={() => handleQuickAction(leave.id, 'approved')}
                          className="flex-1 py-2 px-2 rounded-xl bg-gradient-to-r from-sage/20 to-sage/30 text-black hover:from-sage/30 hover:to-sage/40 transition-all duration-300 text-xs font-medium"
                        >
                          <i className="fas fa-check text-black mr-1"></i>
                          Approve
                        </button>
                        <button
                          onClick={() => openCommentModal(leave, 'rejected')}
                          className="flex-1 py-2 px-2 rounded-xl bg-gradient-to-r from-coral/20 to-coral/30 text-black hover:from-coral/30 hover:to-coral/40 transition-all duration-300 text-xs font-medium"
                        >
                          <i className="fas fa-times text-black mr-1"></i>
                          Reject
                        </button>
                      </div>
                    )}
                    
                    <div className="flex justify-center pt-2">
                      <button
                        onClick={() => openCommentModal(leave, leave.status)}
                        className="py-1 px-3 rounded-xl bg-gradient-to-r from-peach/20 to-peach/30 text-black hover:from-peach/30 hover:to-peach/40 transition-all duration-300 text-xs"
                      >
                        <i className="fas fa-comment text-black mr-1"></i>
                        {leave.status === 'pending' ? 'Add Comment' : 'View Details'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-black">
              <i className="fas fa-inbox text-4xl mb-2 block text-black"></i>
              <p className="text-sm">No leave requests found</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Comment Modal */}
      {showModal && selectedLeave && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-neutral-100">
              <h3 className="text-base sm:text-lg font-semibold flex items-center text-black">
                <i className="fas fa-comment-alt text-black mr-3"></i>
                {statusToUpdate === selectedLeave.status 
                  ? 'Add Comment' 
                  : statusToUpdate === 'approved' 
                    ? 'Approve Leave Request' 
                    : 'Reject Leave Request'}
              </h3>
              <button onClick={closeModal} className="text-neutral-500 hover:text-neutral-700 p-2 rounded-xl hover:bg-neutral-100 transition-colors">
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-4 sm:p-6">
              <div className="mb-4 p-4 bg-gradient-to-r from-mint/10 to-sage/10 rounded-2xl">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 bg-gradient-to-r from-mint to-sage rounded-full flex items-center justify-center mr-3">
                    <i className="fas fa-user text-black"></i>
                  </div>
                  <div>
                    <p className="font-medium text-black">{selectedLeave.employeeName}</p>
                    <p className="text-xs sm:text-sm text-black capitalize">{selectedLeave.type} Leave</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-4 p-4 bg-gradient-to-r from-sage/10 to-peach/10 rounded-2xl">
                <p className="text-xs sm:text-sm text-black mb-1 flex items-center">
                  <i className="fas fa-calendar-alt text-black mr-2"></i>
                  Leave Period
                </p>
                <p className="font-medium text-black text-sm">
                  {format(new Date(selectedLeave.startDate), 'MMM dd, yyyy')} - {format(new Date(selectedLeave.endDate), 'MMM dd, yyyy')}
                </p>
              </div>
              
              <div className="mb-6">
                <label htmlFor="comment" className="form-label flex items-center">
                  <i className="fas fa-edit text-black mr-2"></i>Comments
                </label>
                <textarea
                  id="comment"
                  rows={3}
                  className="form-input resize-none"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment about this leave request..."
                ></textarea>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-end gap-3">
                <button onClick={closeModal} className="btn btn-outline w-full sm:w-auto">
                  <i className="fas fa-times mr-2 text-black"></i>
                  Cancel
                </button>
                <button 
                  onClick={handleSubmitWithComment} 
                  className={`btn w-full sm:w-auto ${
                    statusToUpdate === 'rejected' 
                      ? 'btn-danger' 
                      : statusToUpdate === 'approved' 
                        ? 'btn-success' 
                        : 'btn-primary'
                  }`}
                >
                  <i className={`fas ${
                    statusToUpdate === 'rejected' 
                      ? 'fa-times' 
                      : statusToUpdate === 'approved' 
                        ? 'fa-check' 
                        : 'fa-save'
                  } mr-2 text-black`}></i>
                  {statusToUpdate === selectedLeave.status 
                    ? 'Save Comment' 
                    : statusToUpdate === 'approved' 
                      ? 'Approve' 
                      : 'Reject'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageLeaves;