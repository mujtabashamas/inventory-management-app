'use client';

import { useState,useEffect } from 'react';
import useUserStore from '@/store/userStore';
import toast from 'react-hot-toast';

export default function UsersPage() {
  const { user, isInitialized, initializeAuth } = useUserStore();
  const [users, setUsers] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      role: 'admin',
      isEmailVerified: true,
      createdAt: '2024-01-15T10:30:00Z',
      lastLogin: '2024-03-15T14:22:00Z'
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      role: 'user',
      isEmailVerified: true,
      createdAt: '2024-02-20T09:15:00Z',
      lastLogin: '2024-03-16T11:45:00Z'
    },
    {
      id: 3,
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@example.com',
      role: 'user',
      isEmailVerified: false,
      createdAt: '2024-03-10T16:20:00Z',
      lastLogin: null
    },
    {
      id: 4,
      firstName: 'Sarah',
      lastName: 'Wilson',
      email: 'sarah.wilson@example.com',
      role: 'moderator',
      isEmailVerified: true,
      createdAt: '2024-01-05T08:45:00Z',
      lastLogin: '2024-03-16T09:30:00Z'
    }
  ]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'user',
    password: ''
  });

  useEffect(() => {
    // Initialize auth if not already done
    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, initializeAuth]);

  // Filter users based on search and role filter
  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.firstName} ${user.lastName} ${user.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.firstName || !newUser.lastName || !newUser.email || !newUser.password) {
      toast.error('Please fill in all required fields');
      return;
    }

    const userExists = users.some(user => user.email === newUser.email);
    if (userExists) {
      toast.error('User with this email already exists');
      return;
    }

    const newUserData = {
      id: users.length + 1,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      role: newUser.role,
      isEmailVerified: false,
      createdAt: new Date().toISOString(),
      lastLogin: null
    };

    setUsers([...users, newUserData]);
    setNewUser({ firstName: '', lastName: '', email: '', role: 'user', password: '' });
    setShowAddModal(false);
    toast.success('User added successfully');
  };

  const handleEditUser = (e) => {
    e.preventDefault();
    const updatedUsers = users.map(user => 
      user.id === selectedUser.id ? selectedUser : user
    );
    setUsers(updatedUsers);
    setShowEditModal(false);
    setSelectedUser(null);
    toast.success('User updated successfully');
  };

  const handleDeleteUser = () => {
    const updatedUsers = users.filter(user => user.id !== selectedUser.id);
    setUsers(updatedUsers);
    setShowDeleteModal(false);
    setSelectedUser(null);
    toast.success('User deleted successfully');
  };

  return (
    <>
  <div className='w-full px-6 sm:px-8 lg:px-12 py-8'>
          {/* Header */}
          <div className='mb-8'>
            <div className='flex justify-between items-center'>
              <div>
                <h1 className='text-3xl font-bold text-primary-blue'>Users</h1>
                <p className='text-secondary-gray mt-2'>
                  Manage system users and their permissions
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className='btn-primary px-6 py-3 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200'
              >
                Add User
              </button>
            </div>
          </div>

          {/* Filters and Search */}
          <div className='mb-6 bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray'>
            <div className='flex flex-col sm:flex-row gap-4'>
              <div className='flex-1'>
                <input
                  type='text'
                  placeholder='Search users...'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className='w-full px-4 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                />
              </div>
              <div>
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className='px-4 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                >
                  <option value='all'>All Roles</option>
                  <option value='admin'>Admin</option>
                  <option value='moderator'>Moderator</option>
                  <option value='user'>User</option>
                </select>
              </div>
            </div>
          </div>

          {/* Users Table */}
          <div className='bg-container-primary rounded-xl shadow-lg border border-light-gray overflow-hidden'>
            <div className='overflow-x-auto'>
              <table className='min-w-full divide-y divide-light-gray'>
                <thead className='bg-info-light'>
                  <tr>
                    <th className='px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider'>
                      User
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider'>
                      Role
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider'>
                      Status
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider'>
                      Created
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider'>
                      Last Login
                    </th>
                    <th className='px-6 py-3 text-right text-xs font-medium text-secondary-gray uppercase tracking-wider'>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className='bg-white divide-y divide-light-gray'>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className='hover:bg-info-light transition-colors'>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='flex items-center'>
                          <div className='w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center'>
                            <span className='text-white font-semibold text-sm'>
                              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                            </span>
                          </div>
                          <div className='ml-4'>
                            <div className='text-sm font-medium text-charcoal'>
                              {user.firstName} {user.lastName}
                            </div>
                            <div className='text-sm text-secondary-gray'>
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.role === 'admin' 
                            ? 'bg-error-light text-error-dark'
                            : user.role === 'moderator'
                            ? 'bg-warning-light text-warning-dark'
                            : 'bg-success-light text-success-dark'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.isEmailVerified 
                            ? 'bg-success-light text-success-dark'
                            : 'bg-warning-light text-warning-dark'
                        }`}>
                          {user.isEmailVerified ? 'Verified' : 'Pending'}
                        </span>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-secondary-gray'>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-secondary-gray'>
                        {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                        <div className='flex justify-end space-x-2'>
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowEditModal(true);
                            }}
                            className='text-teal-accent hover:text-teal-light p-1 rounded transition-colors'
                          >
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' />
                            </svg>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowDeleteModal(true);
                            }}
                            className='text-error hover:text-error-dark p-1 rounded transition-colors'
                          >
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredUsers.length === 0 && (
              <div className='text-center py-12'>
                <svg className='mx-auto h-12 w-12 text-light-gray mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z' />
                </svg>
                <p className='text-secondary-gray'>No users found matching your criteria</p>
              </div>
            )}
          </div>
        </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-xl p-6 w-full max-w-md mx-4'>
            <h3 className='text-lg font-semibold text-charcoal mb-4'>Add New User</h3>
            <form onSubmit={handleAddUser} className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>First Name</label>
                <input
                  type='text'
                  value={newUser.firstName}
                  onChange={(e) => setNewUser({...newUser, firstName: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Last Name</label>
                <input
                  type='text'
                  value={newUser.lastName}
                  onChange={(e) => setNewUser({...newUser, lastName: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Email</label>
                <input
                  type='email'
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Password</label>
                <input
                  type='password'
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Role</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                >
                  <option value='user'>User</option>
                  <option value='moderator'>Moderator</option>
                  <option value='admin'>Admin</option>
                </select>
              </div>
              <div className='flex space-x-3 pt-4'>
                <button
                  type='button'
                  onClick={() => {
                    setShowAddModal(false);
                    setNewUser({ firstName: '', lastName: '', email: '', role: 'user', password: '' });
                  }}
                  className='flex-1 px-4 py-2 border border-light-gray text-secondary-gray rounded-lg hover:bg-info-light transition-colors'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  className='flex-1 btn-primary px-4 py-2 rounded-lg font-semibold transition-colors'
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-xl p-6 w-full max-w-md mx-4'>
            <h3 className='text-lg font-semibold text-charcoal mb-4'>Edit User</h3>
            <form onSubmit={handleEditUser} className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>First Name</label>
                <input
                  type='text'
                  value={selectedUser.firstName}
                  onChange={(e) => setSelectedUser({...selectedUser, firstName: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Last Name</label>
                <input
                  type='text'
                  value={selectedUser.lastName}
                  onChange={(e) => setSelectedUser({...selectedUser, lastName: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Email</label>
                <input
                  type='email'
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-charcoal mb-2'>Role</label>
                <select
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                  className='w-full px-3 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors'
                >
                  <option value='user'>User</option>
                  <option value='moderator'>Moderator</option>
                  <option value='admin'>Admin</option>
                </select>
              </div>
              <div className='flex items-center space-x-2'>
                <input
                  type='checkbox'
                  id='emailVerified'
                  checked={selectedUser.isEmailVerified}
                  onChange={(e) => setSelectedUser({...selectedUser, isEmailVerified: e.target.checked})}
                  className='rounded border-light-gray text-primary-blue focus:ring-primary-blue'
                />
                <label htmlFor='emailVerified' className='text-sm text-charcoal'>
                  Email Verified
                </label>
              </div>
              <div className='flex space-x-3 pt-4'>
                <button
                  type='button'
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedUser(null);
                  }}
                  className='flex-1 px-4 py-2 border border-light-gray text-secondary-gray rounded-lg hover:bg-info-light transition-colors'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  className='flex-1 btn-primary px-4 py-2 rounded-lg font-semibold transition-colors'
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Modal */}
      {showDeleteModal && selectedUser && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-xl p-6 w-full max-w-md mx-4'>
            <h3 className='text-lg font-semibold text-charcoal mb-4'>Delete User</h3>
            <p className='text-secondary-gray mb-6'>
              Are you sure you want to delete <strong>{selectedUser.firstName} {selectedUser.lastName}</strong>? 
              This action cannot be undone.
            </p>
            <div className='flex space-x-3'>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedUser(null);
                }}
                className='flex-1 px-4 py-2 border border-light-gray text-secondary-gray rounded-lg hover:bg-info-light transition-colors'
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteUser}
                className='flex-1 px-4 py-2 bg-error text-white rounded-lg hover:bg-error-dark transition-colors font-semibold'
              >
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}