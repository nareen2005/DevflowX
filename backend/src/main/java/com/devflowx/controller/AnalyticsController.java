package com.devflowx.controller;

import com.devflowx.dto.AnalyticsDto;
import com.devflowx.dto.ApiResponse;
import com.devflowx.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/analytics")
@RequiredArgsConstructor
@Tag(name = "Analytics", description = "Dashboard & Analytics APIs")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    @Operation(summary = "Get dashboard statistics")
    public ResponseEntity<ApiResponse<AnalyticsDto.DashboardStats>> getDashboard() {
        return ResponseEntity.ok(ApiResponse.success(analyticsService.getDashboardStats()));
    }

    @GetMapping("/pipelines")
    @Operation(summary = "Get pipeline statistics")
    public ResponseEntity<ApiResponse<AnalyticsDto.PipelineStats>> getPipelineStats() {
        return ResponseEntity.ok(ApiResponse.success(analyticsService.getPipelineStats()));
    }
}
