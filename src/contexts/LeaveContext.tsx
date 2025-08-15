import { createContext, useContext, useState, useEffect } from 'react';
import { Leave, LeaveFormData, LeaveStatistics, LeaveStatus } from '../types';
import { useAuth } from './AuthContext';
import { format } from 'date-fns';

interface LeaveContextType {
  leaves: Leave[];
  userLeaves: Leave[];
  pendingLeaves: Leave[];
  statistics: LeaveStatistics;
  applyLeave: (leaveData: LeaveFormData) => Promise<Leave>;
  updateLeaveStatus: (leaveId: string, status: LeaveStatus, comments?: string) => Promise<Leave>;
  getLeaveById: (id: string) => Leave | undefined;
}

const LeaveContext = createContext<LeaveContextType | undefined>(undefined);

export const useLeave = () => {
  const context = useContext(LeaveContext);
  if (context === undefined) {
    throw new Error('useLeave must be used within a LeaveProvider');
  }
  return context;
};

export const LeaveProvider = ({ children }: { children: React.ReactNode }) => {
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    // Load leaves from localStorage
    const savedLeaves = localStorage.getItem('leaves');
    if (savedLeaves) {
      setLeaves(JSON.parse(savedLeaves));
    } else {
      // Create some sample data for first-time users
      const sampleLeaves = generateSampleLeaves();
      setLeaves(sampleLeaves);
      localStorage.setItem('leaves', JSON.stringify(sampleLeaves));
    }
  }, []);

  // Filter leaves for current user
  const userLeaves = currentUser 
    ? leaves.filter(leave => leave.employeeId === currentUser.id)
    : [];

  // Get pending leaves (for managers)
  const pendingLeaves = leaves.filter(leave => leave.status === 'pending');

  // Calculate statistics
  const statistics: LeaveStatistics = {
    total: userLeaves.length,
    pending: userLeaves.filter(leave => leave.status === 'pending').length,
    approved: userLeaves.filter(leave => leave.status === 'approved').length,
    rejected: userLeaves.filter(leave => leave.status === 'rejected').length
  };

  const applyLeave = async (leaveData: LeaveFormData): Promise<Leave> => {
    if (!currentUser) throw new Error('User not authenticated');
    
    const newLeave: Leave = {
      id: crypto.randomUUID(),
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      type: leaveData.type,
      startDate: leaveData.startDate,
      endDate: leaveData.endDate,
      reason: leaveData.reason,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const updatedLeaves = [...leaves, newLeave];
    setLeaves(updatedLeaves);
    localStorage.setItem('leaves', JSON.stringify(updatedLeaves));
    
    return newLeave;
  };

  const updateLeaveStatus = async (
    leaveId: string, 
    status: LeaveStatus, 
    comments?: string
  ): Promise<Leave> => {
    if (!currentUser) throw new Error('User not authenticated');
    if (currentUser.role !== 'manager') throw new Error('Unauthorized');
    
    const leaveIndex = leaves.findIndex(leave => leave.id === leaveId);
    if (leaveIndex === -1) throw new Error('Leave not found');
    
    const updatedLeave = {
      ...leaves[leaveIndex],
      status,
      comments: comments || leaves[leaveIndex].comments,
      reviewedBy: currentUser.id,
      reviewedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const updatedLeaves = [...leaves];
    updatedLeaves[leaveIndex] = updatedLeave;
    
    setLeaves(updatedLeaves);
    localStorage.setItem('leaves', JSON.stringify(updatedLeaves));
    
    return updatedLeave;
  };

  const getLeaveById = (id: string): Leave | undefined => {
    return leaves.find(leave => leave.id === id);
  };

  const value = {
    leaves,
    userLeaves,
    pendingLeaves,
    statistics,
    applyLeave,
    updateLeaveStatus,
    getLeaveById,
  };

  return <LeaveContext.Provider value={value}>{children}</LeaveContext.Provider>;
};

// Helper function to generate sample leaves for demonstration
function generateSampleLeaves(): Leave[] {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const employees = [
    { id: 'emp1', name: 'John Doe' },
    { id: 'emp2', name: 'Jane Smith' },
    { id: 'emp3', name: 'Robert Johnson' },
  ];
  
  const leaveTypes: Leave['type'][] = ['casual', 'sick', 'annual', 'other'];
  const statuses: Leave['status'][] = ['pending', 'approved', 'rejected'];
  
  const sampleLeaves: Leave[] = [];
  
  // Generate 10 sample leaves
  for (let i = 0; i < 10; i++) {
    const employee = employees[i % employees.length];
    const startDate = new Date(year, month, i + 1);
    const endDate = new Date(year, month, i + 3);
    
    sampleLeaves.push({
      id: `leave-${i + 1}`,
      employeeId: employee.id,
      employeeName: employee.name,
      type: leaveTypes[i % leaveTypes.length],
      startDate: format(startDate, 'yyyy-MM-dd'),
      endDate: format(endDate, 'yyyy-MM-dd'),
      reason: `Sample reason for leave ${i + 1}`,
      status: statuses[i % statuses.length],
      createdAt: new Date(year, month, i).toISOString(),
      updatedAt: new Date(year, month, i).toISOString(),
    });
  }
  
  return sampleLeaves;
}