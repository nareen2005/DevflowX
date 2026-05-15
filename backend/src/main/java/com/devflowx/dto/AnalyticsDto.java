package com.devflowx.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.Map;

public class AnalyticsDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class DashboardStats {
        private long totalProjects;
        private long activeProjects;
        private long totalTasks;
        private long completedTasks;
        private long pendingTasks;
        private long inProgressTasks;
        private long totalPipelines;
        private long successfulPipelines;
        private long failedPipelines;
        private long runningContainers;
        private long totalMembers;
        private double deploymentSuccessRate;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class SprintAnalytics {
        private Long sprintId;
        private String sprintName;
        private long totalTasks;
        private long completedTasks;
        private long todoTasks;
        private long inProgressTasks;
        private long testingTasks;
        private double completionRate;
        private Map<String, Long> dailyProgress;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class PipelineStats {
        private long totalBuilds;
        private long successCount;
        private long failureCount;
        private long runningCount;
        private double successRate;
        private double avgDuration;
    }
}
