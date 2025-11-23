using FescApi.DTOs;

namespace FescApi.Services
{
    public interface ITaskService
    {
        Task<List<TaskDto>> GetTasksAsync(string userId);
        Task<TaskDto> GetTaskAsync(string id, string userId);
        Task<TaskDto> CreateTaskAsync(CreateTaskRequest request, string userId);
        Task<TaskDto> UpdateTaskAsync(string id, UpdateTaskRequest request, string userId);
        Task DeleteTaskAsync(string id, string userId);
    }
}
