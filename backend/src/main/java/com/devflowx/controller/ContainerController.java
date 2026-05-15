package com.devflowx.controller;

import com.devflowx.dto.ApiResponse;
import com.devflowx.entity.ContainerStatus;
import com.devflowx.service.ContainerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/containers")
@RequiredArgsConstructor
@Tag(name = "Containers", description = "Docker Container Monitoring APIs")
public class ContainerController {

    private final ContainerService containerService;

    @GetMapping
    @Operation(summary = "Get all containers")
    public ResponseEntity<ApiResponse<List<ContainerStatus>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(containerService.getAllContainers()));
    }

    @GetMapping("/project/{projectId}")
    @Operation(summary = "Get containers by project")
    public ResponseEntity<ApiResponse<List<ContainerStatus>>> getByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(ApiResponse.success(containerService.getContainersByProject(projectId)));
    }
}
