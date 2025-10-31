using System;

namespace TaskAPI
{
    public class TaskItem
    {
        public Guid Id { get; set; }
        public string Description { get; set; }
        public bool IsCompleted { get; set; }

        public TaskItem()
        {
            Id = Guid.NewGuid();
        }
    }
}