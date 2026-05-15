package com.devflowx.service;

import com.devflowx.dto.ProjectDto;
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
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;
    private final SprintRepository sprintRepository;
    private final SecurityUtils securityUtils;

    public List<ProjectDto.Response> getAllProjects() {
        return projectRepository.findAll().stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public ProjectDto.Response getProject(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        return mapToResponse(project);
    }

    @Transactional
    public ProjectDto.Response createProject(ProjectDto.CreateRequest request) {
        if (projectRepository.existsByProjectKey(request.getProjectKey())) {
            throw new BadRequestException("Project key already exists");
        }
        User currentUser = securityUtils.getCurrentUser();

        Project project = Project.builder()
                .name(request.getName())
                .description(request.getDescription())
                .projectKey(request.getProjectKey().toUpperCase())
                .priority(request.getPriority() != null ? Project.Priority.valueOf(request.getPriority().toUpperCase()) : Project.Priority.MEDIUM)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .owner(currentUser)
                .build();
        project.getMembers().add(currentUser);
        project = projectRepository.save(project);
        return mapToResponse(project);
    }

    @Transactional
    public ProjectDto.Response updateProject(Long id, ProjectDto.CreateRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        if (request.getPriority() != null) project.setPriority(Project.Priority.valueOf(request.getPriority().toUpperCase()));
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        return mapToResponse(projectRepository.save(project));
    }

    public void deleteProject(Long id) {
        if (!projectRepository.existsById(id)) throw new ResourceNotFoundException("Project not found");
        projectRepository.deleteById(id);
    }

    @Transactional
    public ProjectDto.Response addMember(Long projectId, Long userId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        project.getMembers().add(user);
        return mapToResponse(projectRepository.save(project));
    }

    private ProjectDto.Response mapToResponse(Project project) {
        long totalTasks = taskRepository.countByProjectId(project.getId());
        long completedTasks = taskRepository.countByProjectIdAndStatus(project.getId(), Task.Status.DONE);
        int activeSprints = sprintRepository.findByProjectIdAndStatus(project.getId(), Sprint.Status.ACTIVE).size();

        List<ProjectDto.MemberInfo> members = project.getMembers().stream()
                .map(u -> ProjectDto.MemberInfo.builder()
                        .id(u.getId()).username(u.getUsername())
                        .fullName(u.getFullName()).avatar(u.getAvatar())
                        .role(u.getRole().name()).build())
                .collect(Collectors.toList());

        return ProjectDto.Response.builder()
                .id(project.getId())
                .name(project.getName())
                .description(project.getDescription())
                .projectKey(project.getProjectKey())
                .priority(project.getPriority().name())
                .status(project.getStatus().name())
                .startDate(project.getStartDate())
                .endDate(project.getEndDate())
                .ownerName(project.getOwner() != null ? project.getOwner().getFullName() : null)
                .ownerId(project.getOwner() != null ? project.getOwner().getId() : null)
                .memberCount(project.getMembers().size())
                .totalTasks(totalTasks)
                .completedTasks(completedTasks)
                .activeSprints(activeSprints)
                .members(members)
                .createdAt(project.getCreatedAt())
                .build();
    }
}
