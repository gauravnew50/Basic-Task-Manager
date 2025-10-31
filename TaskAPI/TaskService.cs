using System;
using System.Collections.Generic;
using System.Linq;

namespace TaskAPI
{
    public class TaskService
    {
        private readonly List<TaskItem> _tasks = new List<TaskItem>();

        public List<TaskItem> GetAllTasks()
        {
            return _tasks;
        }

        public TaskItem GetTaskById(Guid id)
        {
            return _tasks.FirstOrDefault(t => t.Id == id);
        }

        public TaskItem AddTask(TaskItem task)
        {
            _tasks.Add(task);
            return task;
        }

        public TaskItem UpdateTask(Guid id, TaskItem updatedTask)
        {
            var existingTask = _tasks.FirstOrDefault(t => t.Id == id);
            if (existingTask != null)
            {
                existingTask.Description = updatedTask.Description;
                existingTask.IsCompleted = updatedTask.IsCompleted;
            }
            return existingTask;
        }

        public bool DeleteTask(Guid id)
        {
            var task = _tasks.FirstOrDefault(t => t.Id == id);
            if (task != null)
            {
                _tasks.Remove(task);
                return true;
            }
            return false;
        }
    }
}