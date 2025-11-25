
import { LucideIcon } from 'lucide-react';

export interface KPI {
  title: string;
  value: string;
  trend: number; // Percentage
  trendUp: boolean;
  icon: LucideIcon;
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Pending' | 'Inactive';
  lastActive: string;
  avatar: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  budget: number; // in MAD
  status: 'In Progress' | 'Completed' | 'Delayed';
  progress: number;
  dueDate: string;
  team: string[]; // Avatar URLs
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  client: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  type: 'success' | 'warning' | 'info' | 'error';
}

export enum NavItem {
  Dashboard = 'Dashboard',
  Users = 'Users',
  Projects = 'Projects',
  Analytics = 'Analytics',
  Billing = 'Billing',
  Reports = 'Reports',
  Settings = 'Settings',
}

export interface DashboardState {
  users: User[];
  projects: Project[];
  invoices: Invoice[];
  revenue: ChartDataPoint[];
  traffic: ChartDataPoint[];
  activities: Activity[];
}
