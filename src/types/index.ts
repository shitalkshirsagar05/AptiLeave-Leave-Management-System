export type User = {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'manager';
};

export type LeaveType = 'casual' | 'sick' | 'annual' | 'maternity' | 'paternity' | 'unpaid' | 'other';

export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export type Leave = {
  id: string;
  employeeId: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  createdAt: string;
  updatedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  comments?: string;
};

export type LeaveFormData = {
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
};

export type AuthFormData = {
  name?: string;
  email: string;
  password: string;
};

export type LeaveStatistics = {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
};