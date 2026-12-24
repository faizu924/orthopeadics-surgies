import type React from 'react';
import {
  Activity,
  BarChart3,
  Calendar,
  FileScan,
  Home,
  Scissors,
  Users,
} from 'lucide-react';
import type { NavModule } from '../types/ortho';

export const NAV_ITEMS: { id: NavModule; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'patients', label: 'Patient Management', icon: Users },
  { id: 'investigations', label: 'Investigations & Imaging', icon: FileScan },
  { id: 'surgeries', label: 'Surgeries', icon: Scissors },
  { id: 'postop', label: 'Post-operative Care', icon: Activity },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];
