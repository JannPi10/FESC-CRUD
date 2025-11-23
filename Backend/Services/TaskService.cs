using Microsoft.EntityFrameworkCore;
using FescApi.Data;
using FescApi.DTOs;
using FescApi.Models;

namespace FescApi.Services
{
    public class TaskService : ITaskService
    {
        private readonly ApplicationDbContext _context;

        public TaskService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<TaskDto>> GetTasksAsync(string userId)
        {
            var tasks = await _context.Tasks
                .Where(t => t.UserId == userId)
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();

            return tasks.Select(MapToDto).ToList();
        }

        public async Task<TaskDto> GetTaskAsync(string id, string userId)
        {
            var task = await _context.Tasks
                .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

            if (task == null)
                throw new KeyNotFoundException("Tarea no encontrada");

            return MapToDto(task);
        }

        public async Task<TaskDto> CreateTaskAsync(CreateTaskRequest request, string userId)
        {
            var task = new TaskItem
            {
                Title = request.Title,
                Description = request.Description,
                Priority = request.Priority,
                DueDate = request.DueDate,
                Assignee = request.Assignee,
                UserId = userId,
                Status = "todo"
            };

            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();

            return MapToDto(task);
        }

        public async Task<TaskDto> UpdateTaskAsync(string id, UpdateTaskRequest request, string userId)
        {
            var task = await _context.Tasks
                .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

            if (task == null)
                throw new KeyNotFoundException("Tarea no encontrada");

            if (!string.IsNullOrEmpty(request.Title))
                task.Title = request.Title;

            if (!string.IsNullOrEmpty(request.Description))
                task.Description = request.Description;

            if (!string.IsNullOrEmpty(request.Status))
                task.Status = request.Status;

            if (!string.IsNullOrEmpty(request.Priority))
                task.Priority = request.Priority;

            if (request.DueDate.HasValue)
                task.DueDate = request.DueDate.Value;

            if (!string.IsNullOrEmpty(request.Assignee))
                task.Assignee = request.Assignee;

            task.UpdatedAt = DateTime.UtcNow;

            _context.Tasks.Update(task);
            await _context.SaveChangesAsync();

            return MapToDto(task);
        }

        public async Task DeleteTaskAsync(string id, string userId)
        {
            var task = await _context.Tasks
                .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

            if (task == null)
                throw new KeyNotFoundException("Tarea no encontrada");

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();
        }

        private static TaskDto MapToDto(TaskItem task)
        {
            return new TaskDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                DueDate = task.DueDate,
                Assignee = task.Assignee,
                UserId = task.UserId,
                CreatedAt = task.CreatedAt,
                UpdatedAt = task.UpdatedAt
            };
        }
    }
}
