package com.devflowx.service;

import com.devflowx.dto.AnalyticsDto;
import com.devflowx.entity.*;
import com.devflowx.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;
    private final PipelineRepository pipelineRepository;
    private final ContainerRepository containerRepository;
    private final UserRepository userRepository;
    private final SprintRepository sprintRepository;

    public AnalyticsDto.DashboardStats getDashboardStats() {
        long totalProjects = projectRepository.count();
        long totalTasks = taskRepository.count();
        long completedTasks = taskRepository.findAll().stream()
                .filter(t -> t.getStatus() == Task.Status.DONE).count();
        long inProgressTasks = taskRepository.findAll().stream()
                .filter(t -> t.getStatus() == Task.Status.IN_PROGRESS).count();
        long pendingTasks = totalTasks - completedTasks;
        long totalPipelines = pipelineRepository.count();
        long successfulPipelines = pipelineRepository.countByStatus(Pipeline.Status.SUCCESS);
        long failedPipelines = pipelineRepository.countByStatus(Pipeline.Status.FAILED);
        long runningContainers = containerRepository.countByStatus(ContainerStatus.Status.RUNNING);
        long totalMembers = userRepository.count();

        double deploymentSuccessRate = totalPipelines > 0
                ? (double) successfulPipelines / totalPipelines * 100 : 0;

        return AnalyticsDto.DashboardStats.builder()
                .totalProjects(totalProjects)
                .activeProjects(totalProjects)
                .totalTasks(totalTasks)
                .completedTasks(completedTasks)
                .pendingTasks(pendingTasks)
                .inProgressTasks(inProgressTasks)
                .totalPipelines(totalPipelines)
                .successfulPipelines(successfulPipelines)
                .failedPipelines(failedPipelines)
                .runningContainers(runningContainers)
                .totalMembers(totalMembers)
                .deploymentSuccessRate(Math.round(deploymentSuccessRate * 100.0) / 100.0)
                .build();
    }

    public AnalyticsDto.PipelineStats getPipelineStats() {
        long total = pipelineRepository.count();
        long success = pipelineRepository.countByStatus(Pipeline.Status.SUCCESS);
        long failed = pipelineRepository.countByStatus(Pipeline.Status.FAILED);
        long running = pipelineRepository.countByStatus(Pipeline.Status.RUNNING);
        double successRate = total > 0 ? (double) success / total * 100 : 0;

        List<Pipeline> all = pipelineRepository.findAll();
        double avgDuration = all.stream()
                .filter(p -> p.getDuration() != null)
                .mapToInt(Pipeline::getDuration)
                .average().orElse(0);

        return AnalyticsDto.PipelineStats.builder()
                .totalBuilds(total)
                .successCount(success)
                .failureCount(failed)
                .runningCount(running)
                .successRate(Math.round(successRate * 100.0) / 100.0)
                .avgDuration(Math.round(avgDuration * 100.0) / 100.0)
                .build();
    }
}
