package com.devflowx.repository;

import com.devflowx.entity.Pipeline;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PipelineRepository extends JpaRepository<Pipeline, Long> {
    List<Pipeline> findByProjectIdOrderByStartedAtDesc(Long projectId);
    List<Pipeline> findTop10ByOrderByStartedAtDesc();
    long countByStatus(Pipeline.Status status);
}
