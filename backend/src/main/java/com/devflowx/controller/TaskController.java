package com.devflowx.controller;

import com.devflowx.dto.ApiResponse;
import com.devflowx.dto.TaskDto;
import com.devflowx.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@RequiredArgsConstructor
@Tag(name = "Tasks", description = "Task & Kanban Board APIs")
public class TaskController {

    private final TaskService taskService;

    @GetMapping("/project/{projectId}")
    @Operation(summary = "Get tasks by project")
    public ResponseEntity<ApiResponse<List<TaskDto.Response>>> getByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(ApiResponse.success(taskService.getTasksByProject(projectId)));
    }

    @GetMapping("/sprint/{sprintId}")
    @Operation(summary = "Get tasks by sprint")
    public ResponseEntity<ApiResponse<List<TaskDto.Response>>> getBySprint(@PathVariable Long sprintId) {
        return ResponseEntity.ok(ApiResponse.success(taskService.getTasksBySprint(sprintId)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get task by ID")
    public ResponseEntity<ApiResponse<TaskDto.Response>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(taskService.getTask(id)));
    }

    @PostMapping("/project/{projectId}")
    @Operation(summary = "Create task in project")
    public ResponseEntity<ApiResponse<TaskDto.Response>> create(@PathVariable Long projectId, @Valid @RequestBody TaskDto.CreateRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Task created", taskService.createTask(projectId, request)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update task")
    public ResponseEntity<ApiResponse<TaskDto.Response>> update(@PathVariable Long id, @Valid @RequestBody TaskDto.CreateRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Task updated", taskService.updateTask(id, request)));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update task status (drag-and-drop)")
    public ResponseEntity<ApiResponse<TaskDto.Response>> updateStatus(@PathVariable Long id, @Valid @RequestBody TaskDto.UpdateStatusRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Status updated", taskService.updateTaskStatus(id, request.getStatus())));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete task")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok(ApiResponse.success("Task deleted", null));
    }
}
