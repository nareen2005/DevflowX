package com.devflowx.service;

import com.devflowx.dto.TaskDto;
import com.devflowx.entity.*;
import com.devflowx.exception.*;
import com.devflowx.repository.*;
import com.devflowx.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final ProjectRepository projectRepository;
    private final SprintRepository sprintRepository;
    private final UserRepository userRepository;
    private final SecurityUtils securityUtils;

    public List<TaskDto.Response> getTasksByProject(Long projectId) {
        return taskRepository.findByProjectId(projectId).stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<TaskDto.Response> getTasksBySprint(Long sprintId) {
        return taskRepository.findBySprintId(sprintId).stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public TaskDto.Response getTask(Long id) {
        return mapToResponse(taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found")));
    }

    @Transactional
    public TaskDto.Response createTask(Long projectId, TaskDto.CreateRequest request) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        User reporter = securityUtils.getCurrentUser();

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus() != null ? Task.Status.valueOf(request.getStatus().toUpperCase()) : Task.Status.BACKLOG)
                .priority(request.getPriority() != null ? Task.Priority.valueOf(request.getPriority().toUpperCase()) : Task.Priority.MEDIUM)
                .type(request.getType() != null ? Task.TaskType.valueOf(request.getType().toUpperCase()) : Task.TaskType.TASK)
                .tags(request.getTags())
                .storyPoints(request.getStoryPoints())
                .dueDate(request.getDueDate())
                .project(project)
                .reporter(reporter)
                .build();

        if (request.getSprintId() != null) {
            Sprint sprint = sprintRepository.findById(request.getSprintId())
                    .orElseThrow(() -> new ResourceNotFoundException("Sprint not found"));
            task.setSprint(sprint);
        }
        if (request.getAssigneeId() != null) {
            User assignee = userRepository.findById(request.getAssigneeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assignee not found"));
            task.setAssignee(assignee);
        }

        return mapToResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskDto.Response updateTask(Long id, TaskDto.CreateRequest request) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        if (request.getStatus() != null) task.setStatus(Task.Status.valueOf(request.getStatus().toUpperCase()));
        if (request.getPriority() != null) task.setPriority(Task.Priority.valueOf(request.getPriority().toUpperCase()));
        if (request.getType() != null) task.setType(Task.TaskType.valueOf(request.getType().toUpperCase()));
        task.setTags(request.getTags());
        task.setStoryPoints(request.getStoryPoints());
        task.setDueDate(request.getDueDate());
        if (request.getAssigneeId() != null) {
            task.setAssignee(userRepository.findById(request.getAssigneeId()).orElse(null));
        }
        return mapToResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskDto.Response updateTaskStatus(Long id, String status) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
        task.setStatus(Task.Status.valueOf(status.toUpperCase()));
        return mapToResponse(taskRepository.save(task));
    }

    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) throw new ResourceNotFoundException("Task not found");
        taskRepository.deleteById(id);
    }

    private TaskDto.Response mapToResponse(Task task) {
        return TaskDto.Response.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .status(task.getStatus().name())
                .priority(task.getPriority().name())
                .type(task.getType().name())
                .tags(task.getTags())
                .storyPoints(task.getStoryPoints())
                .dueDate(task.getDueDate())
                .projectId(task.getProject().getId())
                .projectName(task.getProject().getName())
                .sprintId(task.getSprint() != null ? task.getSprint().getId() : null)
                .sprintName(task.getSprint() != null ? task.getSprint().getName() : null)
                .assigneeId(task.getAssignee() != null ? task.getAssignee().getId() : null)
                .assigneeName(task.getAssignee() != null ? task.getAssignee().getFullName() : null)
                .assigneeAvatar(task.getAssignee() != null ? task.getAssignee().getAvatar() : null)
                .reporterId(task.getReporter() != null ? task.getReporter().getId() : null)
                .reporterName(task.getReporter() != null ? task.getReporter().getFullName() : null)
                .commentCount(task.getComments() != null ? task.getComments().size() : 0)
                .createdAt(task.getCreatedAt())
                .updatedAt(task.getUpdatedAt())
                .build();
    }
}
