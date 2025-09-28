import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (!token) {
          throw new Error('No token found. Please log in.');
        }

        const response = await axios.get('http://localhost:8000/api/me/', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-600 mt-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600 mt-10">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Dashboard</h1>
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Profile Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 font-medium">Email:</label>
              <p className="text-gray-800">{user.email}</p>
            </div>
            <div>
              <label className="block text-gray-600 font-medium">First Name:</label>
              <p className="text-gray-800">{user.first_name || 'N/A'}</p>
            </div>
            <div>
              <label className="block text-gray-600 font-medium">Last Name:</label>
              <p className="text-gray-800">{user.last_name || 'N/A'}</p>
            </div>
            <div>
              <label className="block text-gray-600 font-medium">Groups:</label>
              <p className="text-gray-800">{user.groups.join(', ') || 'N/A'}</p>
            </div>
          </div>
          {/* <div className="mt-6">
            <label className="block text-gray-600 font-medium">Permissions:</label>
            <p className="text-sm text-gray-800">
              Staff: {user.is_staff ? 'Yes' : 'No'} | Superuser: {user.is_superuser ? 'Yes' : 'No'}
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;