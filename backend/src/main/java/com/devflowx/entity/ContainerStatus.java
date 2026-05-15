package com.devflowx.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "container_statuses")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ContainerStatus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String containerId;

    @Column(nullable = false)
    private String name;

    private String image;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private Status status = Status.RUNNING;

    private Double cpuUsage;
    private Double memoryUsage;
    private Long memoryLimit;
    private Integer restartCount;
    private String ports;
    private String network;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private Project project;

    private LocalDateTime startedAt;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public enum Status { RUNNING, STOPPED, PAUSED, RESTARTING, ERROR }
}
