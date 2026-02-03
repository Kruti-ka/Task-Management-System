import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logout, isAdmin } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filter, setFilter] = useState('all');
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalTasks: 0,
        limit: 10
    });

    useEffect(() => {
        fetchTasks();
    }, [filter, pagination.currentPage]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const params = {
                page: pagination.currentPage,
                limit: pagination.limit
            };

            if (filter !== 'all') {
                params.status = filter;
            }

            const response = await tasksAPI.getTasks(params);
            setTasks(response.data.data.tasks);
            setPagination(response.data.data.pagination);
            setError('');
        } catch (err) {
            setError('Failed to fetch tasks');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleCreateTask = () => {
        setEditingTask(null);
        setShowModal(true);
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowModal(true);
    };

    const handleDeleteTask = async (taskId) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await tasksAPI.deleteTask(taskId);
            fetchTasks();
        } catch (err) {
            alert('Failed to delete task');
        }
    };

    const handleModalClose = () => {
        setShowModal(false);
        setEditingTask(null);
    };

    const handleTaskSaved = () => {
        setShowModal(false);
        setEditingTask(null);
        fetchTasks();
    };

    const handlePageChange = (newPage) => {
        setPagination({ ...pagination, currentPage: newPage });
    };

    return (
        <div className="dashboard">
            <nav className="dashboard-nav">
                <div className="container">
                    <div className="nav-brand">
                        <h1>📋 TaskFlow</h1>
                    </div>
                    <div className="nav-user">
                        <div className="user-info">
                            <span className="user-email">{user?.email}</span>
                            <span className={`user-badge ${user?.role}`}>
                                {user?.role === 'admin' ? '👑 Admin' : '👤 User'}
                            </span>
                        </div>
                        <button onClick={handleLogout} className="btn btn-outline btn-small">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-header">
                        <div>
                            <h2>My Tasks</h2>
                            <p className="subtitle">
                                {isAdmin ? 'Manage all tasks in the system' : 'Manage your personal tasks'}
                            </p>
                        </div>
                        <button onClick={handleCreateTask} className="btn btn-primary">
                            + New Task
                        </button>
                    </div>

                    <div className="dashboard-filters">
                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                All Tasks
                            </button>
                            <button
                                className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                                onClick={() => setFilter('pending')}
                            >
                                Pending
                            </button>
                            <button
                                className={`filter-btn ${filter === 'in_progress' ? 'active' : ''}`}
                                onClick={() => setFilter('in_progress')}
                            >
                                In Progress
                            </button>
                            <button
                                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                                onClick={() => setFilter('completed')}
                            >
                                Completed
                            </button>
                        </div>
                        <div className="task-count">
                            Total: {pagination.totalTasks} tasks
                        </div>
                    </div>

                    {error && (
                        <div className="alert alert-error">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p>Loading tasks...</p>
                        </div>
                    ) : (
                        <>
                            <TaskList
                                tasks={tasks}
                                onEdit={handleEditTask}
                                onDelete={handleDeleteTask}
                                isAdmin={isAdmin}
                                currentUserId={user?.id}
                            />

                            {pagination.totalPages > 1 && (
                                <div className="pagination">
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => handlePageChange(pagination.currentPage - 1)}
                                        disabled={pagination.currentPage === 1}
                                    >
                                        Previous
                                    </button>
                                    <span className="page-info">
                                        Page {pagination.currentPage} of {pagination.totalPages}
                                    </span>
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => handlePageChange(pagination.currentPage + 1)}
                                        disabled={pagination.currentPage === pagination.totalPages}
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {showModal && (
                <TaskModal
                    task={editingTask}
                    onClose={handleModalClose}
                    onSave={handleTaskSaved}
                />
            )}
        </div>
    );
};

export default Dashboard;
