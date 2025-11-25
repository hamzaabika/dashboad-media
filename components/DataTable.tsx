
import React from 'react';
import { MoreHorizontal, Download, Filter, Trash2, Edit2 } from 'lucide-react';
import { User } from '../types';

interface DataTableProps {
  users: User[];
  onDelete: (id: string) => void;
  compact?: boolean;
}

export const DataTable: React.FC<DataTableProps> = ({ users, onDelete, compact = false }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h3 className="text-lg font-bold text-gray-900">User Database</h3>
            <p className="text-sm text-gray-500">Manage your team members and permissions</p>
        </div>
        {!compact && (
          <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <Filter size={16} /> Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <Download size={16} /> Export
              </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
            <thead className="bg-nova-secondary">
                <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Status</th>
                    {!compact && <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Last Active</th>}
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {users.length > 0 ? users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50/80 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                                <div className="h-10 w-10 flex-shrink-0">
                                    <img className="h-10 w-10 rounded-full object-cover ring-2 ring-white" src={user.avatar} alt="" />
                                </div>
                                <div className="ml-4">
                                    <div className="text-sm font-semibold text-gray-900">{user.name}</div>
                                    <div className="text-sm text-gray-500">{user.email}</div>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-700 font-medium">{user.role}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`
                                inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                                ${user.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : ''}
                                ${user.status === 'Inactive' ? 'bg-gray-50 text-gray-700 border-gray-100' : ''}
                                ${user.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : ''}
                            `}>
                                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 
                                    ${user.status === 'Active' ? 'bg-green-500' : ''}
                                    ${user.status === 'Inactive' ? 'bg-gray-400' : ''}
                                    ${user.status === 'Pending' ? 'bg-yellow-500' : ''}
                                `}></span>
                                {user.status}
                            </span>
                        </td>
                        {!compact && (
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {user.lastActive}
                          </td>
                        )}
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <button className="text-gray-400 hover:text-nova-primary transition-colors p-2 hover:bg-gray-100 rounded-full">
                                  <Edit2 size={16} />
                              </button>
                              <button 
                                onClick={() => onDelete(user.id)}
                                className="text-gray-400 hover:text-nova-danger transition-colors p-2 hover:bg-red-50 rounded-full"
                              >
                                  <Trash2 size={16} />
                              </button>
                            </div>
                        </td>
                    </tr>
                )) : (
                  <tr>
                    <td colSpan={compact ? 4 : 5} className="px-6 py-8 text-center text-gray-500">
                      No users found matching your search.
                    </td>
                  </tr>
                )}
            </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      {!compact && users.length > 0 && (
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-900">1</span> to <span className="font-medium text-gray-900">{users.length}</span> results
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50" disabled>Previous</button>
              <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50" disabled>Next</button>
            </div>
        </div>
      )}
    </div>
  );
};