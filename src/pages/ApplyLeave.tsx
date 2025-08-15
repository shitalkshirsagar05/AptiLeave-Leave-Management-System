import { useState } from 'react';
import { useLeave } from '../contexts/LeaveContext';
import { LeaveFormData, LeaveType } from '../types';

const leaveTypes: { value: LeaveType; label: string; icon: string; color: string }[] = [
  { value: 'casual', label: 'Casual Leave', icon: 'fa-umbrella-beach', color: 'from-mint to-mint-dark' },
  { value: 'sick', label: 'Sick Leave', icon: 'fa-hospital', color: 'from-coral to-coral-dark' },
  { value: 'annual', label: 'Annual Leave', icon: 'fa-plane', color: 'from-sage to-sage-dark' },
  { value: 'maternity', label: 'Maternity Leave', icon: 'fa-baby', color: 'from-peach to-peach-dark' },
  { value: 'paternity', label: 'Paternity Leave', icon: 'fa-male', color: 'from-mint to-sage' },
  { value: 'unpaid', label: 'Unpaid Leave', icon: 'fa-wallet', color: 'from-neutral-400 to-neutral-500' },
  { value: 'other', label: 'Other', icon: 'fa-ellipsis-h', color: 'from-peach to-coral' },
];

const ApplyLeave = () => {
  const { applyLeave } = useLeave();
  const [formData, setFormData] = useState<LeaveFormData>({
    type: 'casual',
    startDate: '',
    endDate: '',
    reason: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      
      if (start > end) {
        newErrors.endDate = 'End date cannot be before start date';
      }
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason is required';
    } else if (formData.reason.length < 5) {
      newErrors.reason = 'Reason should be at least 5 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is changed
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      setLoading(true);
      await applyLeave(formData);
      setSuccess(true);
      
      // Reset form after successful submission
      setFormData({
        type: 'casual',
        startDate: '',
        endDate: '',
        reason: '',
      });
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Failed to apply for leave:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectedLeaveType = leaveTypes.find(type => type.value === formData.type);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center mb-4">
          <i className="fas fa-plus-circle text-2xl sm:text-3xl lg:text-4xl text-black mr-2 sm:mr-3 lg:mr-4 animate-bounce-soft"></i>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">
            Apply for Leave
          </h1>
        </div>
        <p className="text-black text-sm sm:text-base lg:text-lg flex items-center">
          <i className="fas fa-info-circle text-black mr-2"></i>
          Submit your leave request with all the necessary details
        </p>
      </div>
      
      {success && (
        <div className="mb-8 p-4 sm:p-6 bg-gradient-to-r from-sage/20 to-mint/20 text-black rounded-3xl flex items-start border border-sage/30 animate-bounce-soft">
          <i className="fas fa-check-circle text-xl sm:text-2xl mr-3 sm:mr-4 mt-1 text-black animate-pulse-soft"></i>
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1 flex items-center text-black">
              Leave Request Submitted Successfully! 
              <i className="fas fa-party-horn ml-2 text-black animate-wiggle"></i>
            </h3>
            <p className="text-black text-sm sm:text-base">Your leave request has been submitted and is pending approval from your manager.</p>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <div className="card animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
              {/* Leave Type Selection */}
              <div>
                <label htmlFor="type" className="form-label text-base sm:text-lg mb-3 sm:mb-4 block flex items-center">
                  <i className="fas fa-tags text-lg sm:text-xl text-black mr-2 sm:mr-3"></i>
                  Leave Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {leaveTypes.map(type => (
                    <label
                      key={type.value}
                      className={`relative cursor-pointer rounded-2xl p-3 sm:p-4 border-2 transition-all duration-300 hover:scale-105 ${
                        formData.type === type.value
                          ? 'border-mint bg-gradient-to-br from-mint/10 to-sage/10 shadow-glow'
                          : 'border-neutral-200 bg-white hover:border-mint/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="type"
                        value={type.value}
                        checked={formData.type === type.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className="text-center">
                        <i className={`fas ${type.icon} text-lg sm:text-2xl mb-1 sm:mb-2 text-black`}></i>
                        <div className="text-xs sm:text-sm font-semibold text-black">{type.label}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Date Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="startDate" className="form-label text-base sm:text-lg flex items-center">
                    <i className="fas fa-calendar-day text-lg sm:text-xl text-black mr-2 sm:mr-3"></i>
                    Start Date
                  </label>
                  <div className="relative">
                    <i className="fas fa-calendar absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
                    <input
                      id="startDate"
                      type="date"
                      name="startDate"
                      className={`form-input text-sm sm:text-base lg:text-lg pl-10 sm:pl-12 ${errors.startDate ? 'border-coral focus:border-coral focus:ring-coral/20' : ''}`}
                      value={formData.startDate}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.startDate && (
                    <p className="form-error flex items-center">
                      <i className="fas fa-exclamation-triangle mr-1 text-black"></i>
                      {errors.startDate}
                    </p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="endDate" className="form-label text-base sm:text-lg flex items-center">
                    <i className="fas fa-calendar-day text-lg sm:text-xl text-black mr-2 sm:mr-3"></i>
                    End Date
                  </label>
                  <div className="relative">
                    <i className="fas fa-calendar absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
                    <input
                      id="endDate"
                      type="date"
                      name="endDate"
                      className={`form-input text-sm sm:text-base lg:text-lg pl-10 sm:pl-12 ${errors.endDate ? 'border-coral focus:border-coral focus:ring-coral/20' : ''}`}
                      value={formData.endDate}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.endDate && (
                    <p className="form-error flex items-center">
                      <i className="fas fa-exclamation-triangle mr-1 text-black"></i>
                      {errors.endDate}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Reason */}
              <div>
                <label htmlFor="reason" className="form-label text-base sm:text-lg flex items-center">
                  <i className="fas fa-comment-alt text-lg sm:text-xl text-black mr-2 sm:mr-3"></i>
                  Reason for Leave
                </label>
                <div className="relative">
                  <i className="fas fa-edit absolute left-4 top-4 text-neutral-400"></i>
                  <textarea
                    id="reason"
                    name="reason"
                    rows={4}
                    className={`form-input resize-none text-sm sm:text-base lg:text-lg pl-10 sm:pl-12 ${errors.reason ? 'border-coral focus:border-coral focus:ring-coral/20' : ''}`}
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Please provide detailed information about your leave request..."
                  ></textarea>
                </div>
                {errors.reason && (
                  <p className="form-error flex items-center">
                    <i className="fas fa-exclamation-triangle mr-1 text-black"></i>
                    {errors.reason}
                  </p>
                )}
              </div>
              
              {/* Submit Button */}
              <div className="flex justify-end pt-2 sm:pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary text-sm sm:text-base lg:text-lg px-6 sm:px-8 py-3 sm:py-4 min-w-[160px] sm:min-w-[200px] w-full sm:w-auto"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <i className="fas fa-spinner animate-spin mr-2 text-black"></i>
                      Submitting...
                    </div>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane mr-2 text-black"></i>
                      Submit Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <div className="card animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-black flex items-center">
              <i className="fas fa-clipboard-list text-black mr-2 sm:mr-3"></i>
              Request Summary
            </h3>
            
            <div className="space-y-3 sm:space-y-4">
              <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-mint/10 to-sage/10 border border-mint/20">
                <div className="flex items-center mb-2">
                  <i className={`fas ${selectedLeaveType?.icon} text-xl sm:text-2xl mr-2 sm:mr-3 text-black`}></i>
                  <div>
                    <p className="font-semibold text-black text-sm sm:text-base">{selectedLeaveType?.label}</p>
                    <p className="text-xs sm:text-sm text-black">Leave Type</p>
                  </div>
                </div>
              </div>

              {formData.startDate && formData.endDate && (
                <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-sage/10 to-peach/10 border border-sage/20">
                  <div className="flex items-center mb-2">
                    <i className="fas fa-clock text-xl sm:text-2xl mr-2 sm:mr-3 text-black"></i>
                    <div>
                      <p className="font-semibold text-black text-sm sm:text-base">
                        {Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} days
                      </p>
                      <p className="text-xs sm:text-sm text-black">Duration</p>
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm text-black mt-2 flex items-center">
                    <i className="fas fa-calendar-alt mr-2 text-black"></i>
                    <p className="break-all">{formData.startDate} to {formData.endDate}</p>
                  </div>
                </div>
              )}

              <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-peach/10 to-coral/10 border border-peach/20">
                <h4 className="font-semibold text-black mb-2 flex items-center text-sm sm:text-base">
                  <i className="fas fa-lightbulb text-black mr-2"></i>
                  Guidelines
                </h4>
                <ul className="text-xs sm:text-sm text-black space-y-1">
                  <li className="flex items-center">
                    <i className="fas fa-check text-black mr-2 text-xs"></i>
                    Submit requests at least 2 days in advance
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-black mr-2 text-xs"></i>
                    Provide detailed reason for leave
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-black mr-2 text-xs"></i>
                    Check with your manager for urgent requests
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-black mr-2 text-xs"></i>
                    You'll receive notification on approval
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;