
import React from 'react';
import { Clock, AlertTriangle, CheckCircle, PlusCircle, FileText, Settings, ArrowRight, Info } from 'lucide-react';
import { Activity } from '../types';

interface RightPanelProps {
  activities: Activity[];
}

export const RightPanel: React.FC<RightPanelProps> = ({ activities }) => {
  return (
    <div className="space-y-6">
      {/* System Health Widget */}
      <div className="bg-nova-secondary rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-nova-primary blur-3xl opacity-20 rounded-full pointer-events-none"></div>
        <div className="relative z-10">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">System Status</h3>
                <span className="flex items-center gap-1 text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                    Operational
                </span>
            </div>
            
            <div className="flex items-center justify-center py-4">
                <div className="relative w-32 h-32">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            fill="transparent"
                            stroke="#ffffff"
                            strokeOpacity="0.1"
                            strokeWidth="12"
                        />
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            fill="transparent"
                            stroke="#4A6CF7"
                            strokeWidth="12"
                            strokeDasharray="351.86"
                            strokeDashoffset="35" // 90%
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold">98%</span>
                        <span className="text-xs text-gray-400">Uptime</span>
                    </div>
                </div>
            </div>
            
            <div className="mt-2 space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-400">CPU Usage</span>
                    <span className="font-medium">42%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                    <div className="bg-nova-primary h-1.5 rounded-full" style={{ width: '42%' }}></div>
                </div>
            </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-gray-200 hover:border-nova-primary hover:bg-blue-50 transition-all group">
                <PlusCircle className="text-gray-400 group-hover:text-nova-primary mb-2" size={24} />
                <span className="text-xs font-medium text-gray-600 group-hover:text-nova-primary">Add Project</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-gray-200 hover:border-nova-primary hover:bg-blue-50 transition-all group">
                <FileText className="text-gray-400 group-hover:text-nova-primary mb-2" size={24} />
                <span className="text-xs font-medium text-gray-600 group-hover:text-nova-primary">New Report</span>
            </button>
        </div>
      </div>

      {/* Live Logs */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900">Live System Log</h3>
            <button className="text-nova-primary hover:text-blue-700 transition-colors">
                <ArrowRight size={18} />
            </button>
        </div>
        
        <div className="space-y-6 relative h-64 overflow-y-auto no-scrollbar pr-2">
             {/* Vertical Line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-100"></div>

            {activities.map((activity, i) => (
                <div key={activity.id} className="relative pl-10 animate-fade-in">
                    <div className={`absolute left-0 top-0 p-1.5 rounded-full border-2 border-white shadow-sm z-10 
                        ${activity.type === 'info' ? 'bg-blue-100 text-blue-600' : ''}
                        ${activity.type === 'warning' ? 'bg-yellow-100 text-yellow-600' : ''}
                        ${activity.type === 'success' ? 'bg-green-100 text-green-600' : ''}
                        ${activity.type === 'error' ? 'bg-red-100 text-red-600' : ''}
                    `}>
                        {activity.type === 'info' && <Settings size={14} />}
                        {activity.type === 'warning' && <AlertTriangle size={14} />}
                        {activity.type === 'success' && <CheckCircle size={14} />}
                        {activity.type === 'error' && <Info size={14} />}
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-900 leading-tight">
                            {activity.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                            <Clock size={10} /> {activity.time}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
