
import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from "@google/genai";
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { KPIGrid } from './components/KPIGrid';
import { ChartsSection } from './components/ChartsSection';
import { DataTable } from './components/DataTable';
import { RightPanel } from './components/RightPanel';
import { NavItem, User, ChartDataPoint, Activity, Project, Invoice } from './types';
import { 
  Briefcase, 
  RefreshCw, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Download, 
  CreditCard, 
  Shield, 
  Bell, 
  User as UserIcon,
  Save,
  MapPin,
  Smartphone,
  Globe
} from 'lucide-react';

// --- Real Data Simulation for Amplevo Media (Moroccan Context) ---

const INITIAL_USERS: User[] = [
  { id: '1', name: 'Hamza Abika', email: 'hamza@amplevo.ma', role: 'Super Admin', status: 'Active', lastActive: 'Now', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hamza' },
  { id: '2', name: 'Fatima Zahra Benali', email: 'f.benali@amplevo.ma', role: 'Marketing Lead', status: 'Active', lastActive: '24 mins ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima' },
  { id: '3', name: 'Youssef El Amrani', email: 'youssef.el@client-tech.ma', role: 'Client Admin', status: 'Active', lastActive: '2 hours ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Youssef' },
  { id: '4', name: 'Amina Tazi', email: 'amina.tazi@freelance.ma', role: 'Content Creator', status: 'Pending', lastActive: '1 day ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina' },
  { id: '5', name: 'Omar Idrissi', email: 'o.idrissi@amplevo.ma', role: 'Analyst', status: 'Active', lastActive: '5 hours ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Omar' },
  { id: '6', name: 'Khadija Alami', email: 'k.alami@partners.ma', role: 'Viewer', status: 'Inactive', lastActive: '5 days ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khadija' },
  { id: '7', name: 'Karim Bennani', email: 'k.bennani@enterprise.ma', role: 'Client Admin', status: 'Active', lastActive: '12 mins ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Karim' },
];

const INITIAL_PROJECTS: Project[] = [
  { id: '1', name: 'OCP Sustainability Portal', client: 'OCP Group', budget: 450000, status: 'In Progress', progress: 65, dueDate: 'Oct 15, 2024', team: ['https://api.dicebear.com/7.x/avataaars/svg?seed=Hamza', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima'] },
  { id: '2', name: 'ONCF Mobile App Redesign', client: 'ONCF', budget: 280000, status: 'Completed', progress: 100, dueDate: 'Sep 01, 2024', team: ['https://api.dicebear.com/7.x/avataaars/svg?seed=Omar'] },
  { id: '3', name: 'Maroc Telecom Data Dashboard', client: 'Maroc Telecom', budget: 520000, status: 'Delayed', progress: 40, dueDate: 'Nov 30, 2024', team: ['https://api.dicebear.com/7.x/avataaars/svg?seed=Youssef', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina'] },
  { id: '4', name: 'CIH Bank Marketing Site', client: 'CIH Bank', budget: 150000, status: 'In Progress', progress: 25, dueDate: 'Dec 10, 2024', team: ['https://api.dicebear.com/7.x/avataaars/svg?seed=Hamza'] },
];

const INITIAL_INVOICES: Invoice[] = [
  { id: 'INV-2024-001', date: 'Sep 28, 2024', amount: 12500, status: 'Paid', client: 'OCP Group' },
  { id: 'INV-2024-002', date: 'Sep 25, 2024', amount: 8400, status: 'Pending', client: 'Maroc Telecom' },
  { id: 'INV-2024-003', date: 'Sep 10, 2024', amount: 45000, status: 'Paid', client: 'ONCF' },
  { id: 'INV-2024-004', date: 'Aug 30, 2024', amount: 3200, status: 'Overdue', client: 'StartUp Morocco' },
];

const INITIAL_REVENUE: ChartDataPoint[] = [
  { name: 'Jul', value: 42000, value2: 28000 },
  { name: 'Aug', value: 49000, value2: 32000 },
  { name: 'Sep', value: 45000, value2: 30000 },
  { name: 'Oct', value: 58000, value2: 38000 },
  { name: 'Nov', value: 62000, value2: 41000 },
  { name: 'Dec', value: 84000, value2: 56000 },
];

const INITIAL_TRAFFIC: ChartDataPoint[] = [
  { name: 'Mon', value: 12500 },
  { name: 'Tue', value: 15200 },
  { name: 'Wed', value: 14800 },
  { name: 'Thu', value: 16900 },
  { name: 'Fri', value: 19500 },
  { name: 'Sat', value: 10400 },
  { name: 'Sun', value: 11200 },
];

const REGIONAL_TRAFFIC: ChartDataPoint[] = [
  { name: 'Casablanca', value: 45000 },
  { name: 'Rabat', value: 28000 },
  { name: 'Marrakech', value: 15000 },
  { name: 'Tangier', value: 12000 },
  { name: 'Agadir', value: 8000 },
];

const App: React.FC = () => {
  // --- State ---
  const [activeTab, setActiveTab] = useState<NavItem>(NavItem.Dashboard);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Data State
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [revenueData] = useState<ChartDataPoint[]>(INITIAL_REVENUE);
  const [trafficData] = useState<ChartDataPoint[]>(INITIAL_TRAFFIC);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Settings State
  const [settings, setSettings] = useState({
    notifications: true,
    twoFactor: true,
    emailAlerts: false,
    theme: 'light'
  });

  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', title: 'Q4 Performance Report generated', time: '10m ago', type: 'success' },
    { id: '2', title: 'New client onboarded: Maroc Telecom', time: '2h ago', type: 'info' },
    { id: '3', title: 'Server load peak at 88% (Casablanca)', time: '4h ago', type: 'warning' },
    { id: '4', title: 'Data sync failed for Region Tangier', time: '6h ago', type: 'error' },
  ]);
  
  // AI State
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // --- Derived State (Real-time KPIs) ---
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'Active').length;
  const totalRevenue = revenueData.reduce((acc, curr) => acc + curr.value, 0);
  const conversionRate = (activeUsers / totalUsers * 100).toFixed(1);

  // Filtered Users
  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  // --- Actions ---

  const handleAddUser = () => {
    const names = ['Mohamed Chafik', 'Hassan El Fassi', 'Zineb Mansouri', 'Noura Bennani', 'Driss Tazi'];
    const roles = ['Sales', 'Admin', 'Viewer'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomRole = roles[Math.floor(Math.random() * roles.length)];
    const firstName = randomName.split(' ')[0].toLowerCase();
    
    const newUser: User = {
      id: Date.now().toString(),
      name: randomName,
      email: `${firstName}@amplevo.ma`,
      role: randomRole,
      status: 'Active',
      lastActive: 'Just now',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomName.replace(' ', '')}`
    };
    setUsers([newUser, ...users]);
    addActivity(`New user added: ${randomName}`, 'success');
  };

  const handleDeleteUser = (id: string) => {
    const user = users.find(u => u.id === id);
    setUsers(users.filter(u => u.id !== id));
    if (user) {
      addActivity(`User removed: ${user.name}`, 'warning');
    }
  };

  const addActivity = (title: string, type: Activity['type']) => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      title,
      time: 'Just now',
      type
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 10)); // Keep last 10
  };

  const handleSaveSettings = () => {
    addActivity('System settings updated', 'info');
  };

  // --- Gemini AI Integration ---
  const generateAiReport = async () => {
    setIsGeneratingReport(true);
    setAiReport(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const dashboardContext = {
        totalUsers,
        activeUsers,
        totalRevenue,
        activeProjects: projects.filter(p => p.status === 'In Progress').length,
        recentActivity: activities.slice(0, 3).map(a => a.title),
        topUsers: users.slice(0, 3).map(u => u.name),
        company: "Amplevo Media (Morocco)"
      };

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Act as a senior data analyst for Amplevo Media Morocco. 
        Generate a professional HTML executive summary report based on the following JSON dashboard data: ${JSON.stringify(dashboardContext)}. 
        Include a "Strategic Insights" section and a "Recommendations" section tailored for the Moroccan market. 
        Use Tailwind CSS classes for styling (e.g., text-gray-800, font-bold, mb-4, p-4, bg-blue-50, rounded-lg).
        Do not include markdown code blocks, just raw HTML string.`
      });
      
      setAiReport(response.text);
      addActivity('AI Report Generated', 'info');
    } catch (error) {
      console.error("AI Generation failed", error);
      setAiReport('<div class="p-4 bg-red-50 text-red-600 rounded-lg">Failed to generate report. Please try again later.</div>');
      addActivity('Report generation failed', 'error');
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // --- View Rendering Logic ---
  const renderContent = () => {
    switch (activeTab) {
      case NavItem.Users:
        return (
           <div className="space-y-6 animate-fade-in-up">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                <button onClick={handleAddUser} className="bg-nova-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30">
                  + Add Member
                </button>
              </div>
              <DataTable users={filteredUsers} onDelete={handleDeleteUser} />
           </div>
        );
      
      case NavItem.Projects:
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Active Projects</h2>
              <button className="bg-nova-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30">
                + New Project
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4" 
                     style={{ borderLeftColor: project.status === 'In Progress' ? '#4A6CF7' : project.status === 'Completed' ? '#39D98A' : '#FF4D4F' }}>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{project.client}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium 
                      ${project.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : ''}
                      ${project.status === 'Completed' ? 'bg-green-50 text-green-600' : ''}
                      ${project.status === 'Delayed' ? 'bg-red-50 text-red-600' : ''}
                    `}>
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <Clock size={14} />
                    <span>Due {project.dueDate}</span>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Progress</span>
                      <span className="font-bold text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-nova-primary h-2 rounded-full transition-all duration-1000" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-50 pt-4">
                    <div className="flex -space-x-2">
                      {project.team.map((avatar, idx) => (
                        <img key={idx} src={avatar} alt="Team" className="w-8 h-8 rounded-full border-2 border-white" />
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-50 flex items-center justify-center text-xs text-gray-400 font-medium">+2</div>
                    </div>
                    <span className="font-bold text-gray-900">{project.budget.toLocaleString()} MAD</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case NavItem.Analytics:
        return (
          <div className="space-y-8 animate-fade-in-up">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Analytics Deep Dive</h2>
                <div className="flex bg-white rounded-lg p-1 border border-gray-200">
                  <button className="px-3 py-1 text-sm font-medium bg-gray-100 text-gray-900 rounded">Morocco</button>
                  <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-900">Global</button>
                </div>
              </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg. Session Duration</p>
                    <h3 className="text-2xl font-bold text-gray-900">4m 32s</h3>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-full text-blue-600"><Clock size={24} /></div>
               </div>
               <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Bounce Rate</p>
                    <h3 className="text-2xl font-bold text-gray-900">24.5%</h3>
                  </div>
                  <div className="p-3 bg-green-50 rounded-full text-green-600"><CheckCircle size={24} /></div>
               </div>
               <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Active Regions</p>
                    <h3 className="text-2xl font-bold text-gray-900">12</h3>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-full text-purple-600"><Globe size={24} /></div>
               </div>
             </div>

             <ChartsSection trafficData={trafficData} revenueData={revenueData} />

             {/* Regional Breakdown Table */}
             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Traffic by Region (Morocco)</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    {REGIONAL_TRAFFIC.map((region, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                             <MapPin size={16} />
                           </div>
                           <span className="font-medium text-gray-700">{region.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                           <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                             <div className="h-full bg-nova-primary" style={{ width: `${(region.value / 50000) * 100}%` }}></div>
                           </div>
                           <span className="text-sm font-bold text-gray-900">{region.value.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gray-50 rounded-xl flex items-center justify-center border border-dashed border-gray-200">
                    <p className="text-gray-400 text-sm">Interactive Map Module (Pro Version)</p>
                  </div>
                </div>
             </div>
          </div>
        );

      case NavItem.Billing:
        return (
          <div className="space-y-6 animate-fade-in-up">
             <h2 className="text-2xl font-bold text-gray-900">Billing & Subscription</h2>
             
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Plan Details */}
                <div className="lg:col-span-1 bg-gradient-to-br from-nova-secondary to-gray-900 text-white rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-white/10 rounded-lg"><CreditCard className="text-white" /></div>
                    <span className="text-sm font-medium text-gray-300 uppercase tracking-widest">Current Plan</span>
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Enterprise Pro</h3>
                  <p className="text-gray-400 mb-8">Billed annually. Next payment on Oct 01, 2024.</p>
                  
                  <div className="mb-8 space-y-3">
                     <div className="flex justify-between text-sm"><span className="text-gray-400">Seats Used</span> <span>7 / 10</span></div>
                     <div className="w-full bg-white/10 rounded-full h-1.5"><div className="bg-nova-primary h-1.5 rounded-full" style={{ width: '70%' }}></div></div>
                  </div>

                  <button className="w-full bg-nova-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-colors">
                    Upgrade Plan
                  </button>
                </div>

                {/* Invoices */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-gray-900">Recent Invoices</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Invoice ID</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Date</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Client</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Amount</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Status</th>
                          <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase">Download</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {invoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-gray-50/50">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.id}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">{inv.date}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">{inv.client}</td>
                            <td className="px-6 py-4 text-sm font-bold text-gray-900">{inv.amount.toLocaleString()} MAD</td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                                ${inv.status === 'Paid' ? 'bg-green-50 text-green-700 border-green-100' : ''}
                                ${inv.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : ''}
                                ${inv.status === 'Overdue' ? 'bg-red-50 text-red-700 border-red-100' : ''}
                              `}>{inv.status}</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-gray-400 hover:text-nova-primary transition-colors">
                                <Download size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
             </div>
          </div>
        );

      case NavItem.Settings:
        return (
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
            
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex flex-col md:flex-row">
                {/* Sidebar Settings */}
                <div className="w-full md:w-64 bg-gray-50 p-6 space-y-1">
                   <button className="w-full text-left px-4 py-2 rounded-lg bg-white shadow-sm font-medium text-nova-primary border border-gray-100">General</button>
                   <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">Security</button>
                   <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">Notifications</button>
                   <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">API Keys</button>
                </div>
                
                {/* Form Area */}
                <div className="flex-1 p-8 space-y-8">
                  {/* Profile Section */}
                  <section>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Profile Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <div className="relative">
                          <UserIcon size={18} className="absolute left-3 top-2.5 text-gray-400" />
                          <input type="text" defaultValue="Hamza Abika" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-nova-primary/20 focus:border-nova-primary outline-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                         <div className="relative">
                          <Smartphone size={18} className="absolute left-3 top-2.5 text-gray-400" />
                          <input type="email" defaultValue="hamza@amplevo.ma" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-nova-primary/20 focus:border-nova-primary outline-none" />
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Preferences */}
                  <section>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Preferences</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Push Notifications</p>
                          <p className="text-sm text-gray-500">Receive alerts about system updates</p>
                        </div>
                        <button 
                          onClick={() => setSettings({...settings, notifications: !settings.notifications})}
                          className={`w-12 h-6 rounded-full transition-colors relative ${settings.notifications ? 'bg-nova-primary' : 'bg-gray-200'}`}
                        >
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.notifications ? 'left-7' : 'left-1'}`}></div>
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                          <p className="text-sm text-gray-500">Add an extra layer of security</p>
                        </div>
                        <button 
                          onClick={() => setSettings({...settings, twoFactor: !settings.twoFactor})}
                          className={`w-12 h-6 rounded-full transition-colors relative ${settings.twoFactor ? 'bg-nova-primary' : 'bg-gray-200'}`}
                        >
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.twoFactor ? 'left-7' : 'left-1'}`}></div>
                        </button>
                      </div>
                    </div>
                  </section>
                  
                  <div className="pt-4">
                     <button onClick={handleSaveSettings} className="flex items-center gap-2 bg-nova-primary text-white px-6 py-2.5 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 font-medium">
                       <Save size={18} /> Save Changes
                     </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case NavItem.Reports:
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">AI Executive Reports</h2>
              <button 
                onClick={generateAiReport}
                disabled={isGeneratingReport}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium transition-all
                  ${isGeneratingReport ? 'bg-gray-400 cursor-not-allowed' : 'bg-nova-primary hover:bg-blue-600 shadow-lg shadow-blue-500/30'}
                `}
              >
                <RefreshCw size={20} className={isGeneratingReport ? 'animate-spin' : ''} />
                {isGeneratingReport ? 'Analyzing Data...' : 'Generate New Report'}
              </button>
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm min-h-[400px]">
              {aiReport ? (
                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: aiReport }} />
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <Briefcase size={32} className="text-gray-300" />
                  </div>
                  <p>Click "Generate New Report" to analyze your Amplevo Media metrics using Gemini AI.</p>
                </div>
              )}
            </div>
          </div>
        );

      case NavItem.Dashboard:
      default:
        return (
          <>
            <section className="animate-fade-in-up mb-8">
               <KPIGrid 
                 totalUsers={totalUsers}
                 activeUsers={activeUsers}
                 revenue={totalRevenue}
                 conversion={conversionRate}
               />
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              <div className="xl:col-span-3 space-y-8">
                <ChartsSection trafficData={trafficData} revenueData={revenueData} />
                <DataTable users={filteredUsers.slice(0, 5)} onDelete={handleDeleteUser} compact />
              </div>
              <div className="xl:col-span-1">
                <RightPanel activities={activities} />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex h-screen bg-nova-bg font-sans overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen}
      />

      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${sidebarOpen ? 'ml-64' : 'ml-20'}`}
      >
        <Header 
          title={`${activeTab} Overview`}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="flex-1 overflow-y-auto p-6 sm:p-8 no-scrollbar relative">
           <div className="max-w-7xl mx-auto">
             {renderContent()}
           </div>
          
          <footer className="mt-12 mb-6 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Amplevo Media. Developed by Hamza Abika.
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
