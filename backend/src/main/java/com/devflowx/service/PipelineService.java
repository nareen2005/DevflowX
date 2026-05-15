package com.devflowx.service;

import com.devflowx.entity.*;
import com.devflowx.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PipelineService {

    private final PipelineRepository pipelineRepository;

    public List<Pipeline> getAllPipelines() {
        return pipelineRepository.findTop10ByOrderByStartedAtDesc();
    }

    public List<Pipeline> getPipelinesByProject(Long projectId) {
        return pipelineRepository.findByProjectIdOrderByStartedAtDesc(projectId);
    }

    public Pipeline getPipeline(Long id) {
        return pipelineRepository.findById(id).orElseThrow(() ->
                new com.devflowx.exception.ResourceNotFoundException("Pipeline not found"));
    }
}
