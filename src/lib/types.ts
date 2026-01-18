import { type Timestamp } from 'firebase/firestore';

export type UserProfile = {
  uid: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'EHS Engineer' | 'Supervisor' | 'Associate';
};

export type ActionItem = {
  id: string; // Document ID
  description: string;
  ownerId: string; // User UID
  dueDate: string; // ISO string
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Closed' | 'Overdue';
  sifp: boolean;
  area: string;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
};

export type TrainingRecord = {
  course: string;
  user: UserProfile;
  completionDate: string;
  expirationDate: string;
  status: 'Compliant' | 'Expiring Soon' | 'Expired';
};

export type SifpEvent = {
  id: string;
  description: string;
  date: string;
  area: string;
  risk: 'High' | 'Medium';
};

export type TeamMember = {
  name: string;
  role: string;
  compliance: number;
};
