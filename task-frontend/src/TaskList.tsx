import React from 'react';
import { TaskItem, FilterType } from './types';

interface TaskListProps {
  tasks: TaskItem[];
  filter: FilterType;
  onToggleComplete: (task: TaskItem) => void;
  onDeleteTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, filter, onToggleComplete, onDeleteTask }) => {
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.isCompleted;
    if (filter === 'completed') return task.isCompleted;
    return true;
  });

  return (
    <div className="task-list">
      {filteredTasks.length === 0 ? (
        <p className="text-center text-muted">No tasks to display</p>
      ) : (
        filteredTasks.map(task => (
          <div key={task.id} className="task-item">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => onToggleComplete(task)}
                id={`task-${task.id}`}
              />
              <label
                className={`form-check-label ${task.isCompleted ? 'completed' : ''}`}
                htmlFor={`task-${task.id}`}
              >
                {task.description}
              </label>
            </div>
            <div className="task-actions">
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDeleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;