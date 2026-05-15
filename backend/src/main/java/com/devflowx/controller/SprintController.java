package com.devflowx.controller;

import com.devflowx.dto.ApiResponse;
import com.devflowx.dto.SprintDto;
import com.devflowx.service.SprintService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sprints")
@RequiredArgsConstructor
@Tag(name = "Sprints", description = "Sprint & Agile Management APIs")
public class SprintController {

    private final SprintService sprintService;

    @GetMapping("/project/{projectId}")
    @Operation(summary = "Get sprints by project")
    public ResponseEntity<ApiResponse<List<SprintDto.Response>>> getByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.getSprintsByProject(projectId)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get sprint by ID")
    public ResponseEntity<ApiResponse<SprintDto.Response>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.getSprint(id)));
    }

    @PostMapping("/project/{projectId}")
    @Operation(summary = "Create sprint in project")
    public ResponseEntity<ApiResponse<SprintDto.Response>> create(@PathVariable Long projectId, @Valid @RequestBody SprintDto.CreateRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Sprint created", sprintService.createSprint(projectId, request)));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update sprint status")
    public ResponseEntity<ApiResponse<SprintDto.Response>> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(ApiResponse.success("Sprint status updated", sprintService.updateSprintStatus(id, status)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete sprint")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        sprintService.deleteSprint(id);
        return ResponseEntity.ok(ApiResponse.success("Sprint deleted", null));
    }
}
