export type User = {
  id: string;
  name: string;
  role: 'EHS Engineer' | 'Supervisor' | 'Associate';
};

export type ActionItem = {
  id: string;
  description: string;
  owner: User;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Closed' | 'Overdue';
  sifp: boolean;
  area: string;
};

export type TrainingRecord = {
  course: string;
  user: User;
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
