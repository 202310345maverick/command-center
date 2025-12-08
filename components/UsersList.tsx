// components/UsersList.tsx
import React, { useEffect, useState } from 'react';
import { useMockApi } from '@/hooks/useMockApi';
import type { User } from '@/utils/mockApi';

const UsersList: React.FC = () => {
  const { getUsers, loading, error } = useMockApi();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getUsers();
      if (data) {
        setUsers(data);
      }
    };

    fetchUsers();
  }, [getUsers]);

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-10 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Users</h2>
      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="p-3 bg-white border border-gray-200 rounded shadow-sm hover:shadow transition-shadow"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-medium text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                user.role === 'admin' 
                  ? 'bg-purple-100 text-purple-800'
                  : user.role === 'editor'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersList;