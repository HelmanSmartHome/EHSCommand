import type { ActionItem, User, TeamMember } from './types';

export const users: User[] = [
  { id: 'usr_001', name: 'Jane Doe', role: 'EHS Engineer' },
  { id: 'usr_002', name: 'John Smith', role: 'Supervisor' },
  { id: 'usr_003', name: 'Mike Johnson', role: 'Supervisor' },
  { id: 'usr_004', name: 'Sarah Williams', role: 'Associate' },
  { id: 'usr_005', name: 'David Brown', role: 'Associate' },
];

export const actionItems: ActionItem[] = [
  {
    id: 'act_001',
    description: 'Repair guardrail on mezzanine level, Dock B',
    owner: users[1],
    dueDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
    priority: 'High',
    status: 'Overdue',
    sifp: true,
    area: 'Dock B',
  },
  {
    id: 'act_002',
    description: 'Investigate near miss with forklift at Aisle 12',
    owner: users[0],
    dueDate: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(),
    priority: 'High',
    status: 'In Progress',
    sifp: true,
    area: 'Aisle 12',
  },
  {
    id: 'act_003',
    description: 'Update Hazard Communication SDS binder for new chemical',
    owner: users[0],
    dueDate: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
    priority: 'Medium',
    status: 'Open',
    sifp: false,
    area: 'Chemical Storage',
  },
  {
    id: 'act_004',
    description: 'Conduct weekly housekeeping inspection for Zone 1',
    owner: users[2],
    dueDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    priority: 'Low',
    status: 'Open',
    sifp: false,
    area: 'Zone 1',
  },
  {
    id: 'act_005',
    description: 'Replace worn-out PPE for the night shift team',
    owner: users[1],
    dueDate: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString(),
    priority: 'Medium',
    status: 'Open',
    sifp: false,
    area: 'All Areas',
  },
   {
    id: 'act_006',
    description: 'Fix leak in battery charging station',
    owner: users[2],
    dueDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
    priority: 'High',
    status: 'Overdue',
    sifp: false,
    area: 'Battery Charging',
  },
];

export const teamMembers: TeamMember[] = [
    { name: 'Alice Johnson', role: 'Forklift Operator', compliance: 95 },
    { name: 'Bob Williams', role: 'Picker', compliance: 100 },
    { name: 'Charlie Brown', role: 'Loader', compliance: 80 },
    { name: 'Diana Miller', role: 'Forklift Operator', compliance: 100 },
    { name: 'Ethan Davis', role: 'Picker', compliance: 75 },
    { name: 'Fiona Garcia', role: 'Loader', compliance: 90 },
]
