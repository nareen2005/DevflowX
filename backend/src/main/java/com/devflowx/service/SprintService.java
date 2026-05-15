package com.devflowx.service;

import com.devflowx.dto.SprintDto;
import com.devflowx.entity.*;
import com.devflowx.exception.*;
import com.devflowx.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SprintService {

    private final SprintRepository sprintRepository;
    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;

    public List<SprintDto.Response> getSprintsByProject(Long projectId) {
        return sprintRepository.findByProjectId(projectId).stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public SprintDto.Response getSprint(Long id) {
        return mapToResponse(sprintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sprint not found")));
    }

    @Transactional
    public SprintDto.Response createSprint(Long projectId, SprintDto.CreateRequest request) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        Sprint sprint = Sprint.builder()
                .name(request.getName())
                .goal(request.getGoal())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .project(project)
                .build();

        return mapToResponse(sprintRepository.save(sprint));
    }

    @Transactional
    public SprintDto.Response updateSprintStatus(Long id, String status) {
        Sprint sprint = sprintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sprint not found"));
        sprint.setStatus(Sprint.Status.valueOf(status.toUpperCase()));
        return mapToResponse(sprintRepository.save(sprint));
    }

    public void deleteSprint(Long id) {
        if (!sprintRepository.existsById(id)) throw new ResourceNotFoundException("Sprint not found");
        sprintRepository.deleteById(id);
    }

    private SprintDto.Response mapToResponse(Sprint sprint) {
        List<Task> tasks = taskRepository.findBySprintId(sprint.getId());
        long completed = tasks.stream().filter(t -> t.getStatus() == Task.Status.DONE).count();
        long inProgress = tasks.stream().filter(t -> t.getStatus() == Task.Status.IN_PROGRESS).count();

        return SprintDto.Response.builder()
                .id(sprint.getId())
                .name(sprint.getName())
                .goal(sprint.getGoal())
                .status(sprint.getStatus().name())
                .startDate(sprint.getStartDate())
                .endDate(sprint.getEndDate())
                .projectId(sprint.getProject().getId())
                .projectName(sprint.getProject().getName())
                .totalTasks(tasks.size())
                .completedTasks(completed)
                .inProgressTasks(inProgress)
                .createdAt(sprint.getCreatedAt())
                .build();
    }
}
