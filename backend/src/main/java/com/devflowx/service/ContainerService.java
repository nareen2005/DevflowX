package com.devflowx.service;

import com.devflowx.entity.ContainerStatus;
import com.devflowx.repository.ContainerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContainerService {

    private final ContainerRepository containerRepository;

    public List<ContainerStatus> getAllContainers() {
        return containerRepository.findAll();
    }

    public List<ContainerStatus> getContainersByProject(Long projectId) {
        return containerRepository.findByProjectId(projectId);
    }
}
