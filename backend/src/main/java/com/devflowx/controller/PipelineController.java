package com.devflowx.controller;

import com.devflowx.dto.ApiResponse;
import com.devflowx.entity.Pipeline;
import com.devflowx.service.PipelineService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pipelines")
@RequiredArgsConstructor
@Tag(name = "Pipelines", description = "CI/CD Pipeline Monitoring APIs")
public class PipelineController {

    private final PipelineService pipelineService;

    @GetMapping
    @Operation(summary = "Get recent pipelines")
    public ResponseEntity<ApiResponse<List<Pipeline>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(pipelineService.getAllPipelines()));
    }

    @GetMapping("/project/{projectId}")
    @Operation(summary = "Get pipelines by project")
    public ResponseEntity<ApiResponse<List<Pipeline>>> getByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(ApiResponse.success(pipelineService.getPipelinesByProject(projectId)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get pipeline by ID")
    public ResponseEntity<ApiResponse<Pipeline>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(pipelineService.getPipeline(id)));
    }
}
