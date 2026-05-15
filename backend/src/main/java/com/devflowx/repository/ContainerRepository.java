package com.devflowx.repository;

import com.devflowx.entity.ContainerStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContainerRepository extends JpaRepository<ContainerStatus, Long> {
    List<ContainerStatus> findByProjectId(Long projectId);
    long countByStatus(ContainerStatus.Status status);
}
