import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete, isAdmin, currentUserId }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'completed':
                return 'status-completed';
            case 'in_progress':
                return 'status-progress';
            case 'pending':
                return 'status-pending';
            default:
                return '';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed':
                return '✓';
            case 'in_progress':
                return '⟳';
            case 'pending':
                return '○';
            default:
                return '';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const canModify = (task) => {
        return isAdmin || task.user_id === currentUserId;
    };

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No tasks found</h3>
                <p>Create your first task to get started!</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <div key={task.id} className="task-card">
                    <div className="task-header">
                        <div className="task-title-section">
                            <h3 className="task-title">{task.title}</h3>
                            <span className={`task-status ${getStatusColor(task.status)}`}>
                                <span className="status-icon">{getStatusIcon(task.status)}</span>
                                {task.status.replace('_', ' ')}
                            </span>
                        </div>
                        {canModify(task) && (
                            <div className="task-actions">
                                <button
                                    onClick={() => onEdit(task)}
                                    className="btn-icon"
                                    title="Edit task"
                                >
                                    ✏️
                                </button>
                                <button
                                    onClick={() => onDelete(task.id)}
                                    className="btn-icon"
                                    title="Delete task"
                                >
                                    🗑️
                                </button>
                            </div>
                        )}
                    </div>

                    {task.description && (
                        <p className="task-description">{task.description}</p>
                    )}

                    <div className="task-footer">
                        <span className="task-date">
                            Created: {formatDate(task.created_at)}
                        </span>
                        {task.updated_at !== task.created_at && (
                            <span className="task-date">
                                Updated: {formatDate(task.updated_at)}
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;
