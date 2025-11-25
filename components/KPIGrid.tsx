
import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Users, Briefcase, DollarSign, Activity, Percent } from 'lucide-react';
import { KPI } from '../types';

interface KPIGridProps {
  totalUsers: number;
  activeUsers: number;
  revenue: number;
  conversion: string;
}

export const KPIGrid: React.FC<KPIGridProps> = ({ totalUsers, activeUsers, revenue, conversion }) => {
  const kpis: KPI[] = [
    {
      title: "Total Users",
      value: totalUsers.toLocaleString(),
      trend: 12.5,
      trendUp: true,
      icon: Users,
      color: "#4A6CF7" // Nova Blue
    },
    {
      title: "Active Users",
      value: activeUsers.toLocaleString(),
      trend: 8.2,
      trendUp: true,
      icon: Briefcase,
      color: "#8AA4FF" // Accent Blue
    },
    {
      title: "Monthly Revenue",
      value: `${revenue.toLocaleString()} MAD`,
      trend: 2.4,
      trendUp: false,
      icon: DollarSign,
      color: "#39D98A" // Success Green
    },
    {
      title: "Conversion Rate",
      value: `${conversion}%`,
      trend: 4.1,
      trendUp: true,
      icon: Percent,
      color: "#FFB020" // Warning Yellow
    },
    {
      title: "System Health",
      value: "99.9%",
      trend: 0.1,
      trendUp: true,
      icon: Activity,
      color: "#1E1E2F" // Navy
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {kpis.map((kpi, idx) => (
        <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default">
             <div className="flex justify-between items-start mb-4">
                <div 
                  className="p-3 rounded-2xl transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${kpi.color}15` }} 
                >
                  <kpi.icon size={24} style={{ color: kpi.color }} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${kpi.trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {kpi.trendUp ? <TrendingUp size={12} strokeWidth={3} /> : <TrendingDown size={12} strokeWidth={3} />}
                    <span>{kpi.trend}%</span>
                </div>
             </div>
             <div>
                <p className="text-gray-500 text-sm font-medium mb-1 tracking-wide">{kpi.title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{kpi.value}</h3>
             </div>
        </div>
      ))}
    </div>
  );
};