
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { ChartDataPoint } from '../types';

interface ChartsSectionProps {
  trafficData: ChartDataPoint[];
  revenueData: ChartDataPoint[];
  className?: string;
}

const segmentationData: ChartDataPoint[] = [
  { name: 'Enterprise', value: 35 },
  { name: 'Small Biz', value: 45 },
  { name: 'Individual', value: 20 },
];

const COLORS = ['#1E1E2F', '#4A6CF7', '#8AA4FF'];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-100 shadow-xl rounded-lg text-sm z-50">
        <p className="font-bold text-gray-800 mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                <span className="text-gray-600">{entry.name}:</span>
                <span className="font-semibold text-gray-900">{entry.value.toLocaleString()}</span>
            </div>
        ))}
      </div>
    );
  }
  return null;
};

export const ChartsSection: React.FC<ChartsSectionProps> = ({ trafficData, revenueData, className }) => {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 ${className}`}>
      
      {/* Main Traffic Chart */}
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">User Traffic</h3>
          <select className="text-sm border-gray-200 rounded-lg text-gray-500 bg-gray-50 px-3 py-1 outline-none focus:ring-2 focus:ring-nova-primary/20">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4A6CF7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4A6CF7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4A6CF7', strokeWidth: 1, strokeDasharray: '5 5' }} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#4A6CF7" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#1E1E2F' }}
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-6">User Segmentation</h3>
        <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={segmentationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        animationDuration={1500}
                    >
                        {segmentationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                        verticalAlign="bottom" 
                        height={36} 
                        iconType="circle"
                        formatter={(value) => <span className="text-gray-600 text-sm ml-1">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                <span className="text-3xl font-bold text-gray-800">24k</span>
                <span className="text-xs text-gray-400">Total Users</span>
            </div>
        </div>
      </div>

      {/* Bar Chart - Revenue */}
      <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
          <div className="flex items-center gap-2">
             <span className="flex items-center text-xs text-gray-500"><div className="w-2 h-2 rounded-full bg-nova-secondary mr-1"></div> Gross</span>
             <span className="flex items-center text-xs text-gray-500"><div className="w-2 h-2 rounded-full bg-nova-accent mr-1"></div> Net</span>
          </div>
        </div>
        <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: '#f9fafb'}} />
                    <Bar dataKey="value" fill="#1E1E2F" radius={[4, 4, 0, 0]} maxBarSize={40} animationDuration={1500} />
                    <Bar dataKey="value2" fill="#8AA4FF" radius={[4, 4, 0, 0]} maxBarSize={40} animationDuration={1500} />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
