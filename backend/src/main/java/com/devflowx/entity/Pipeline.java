package com.devflowx.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "pipelines")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Pipeline {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private Status status = Status.PENDING;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private PipelineType type = PipelineType.GITHUB_ACTIONS;

    private String branch;
    private String commitHash;
    private String commitMessage;
    private String triggeredBy;
    private Integer duration; // seconds
    private String buildLogs;

    @Enumerated(EnumType.STRING)
    private Stage currentStage;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private Project project;

    @CreationTimestamp
    private LocalDateTime startedAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    private LocalDateTime completedAt;

    public enum Status { PENDING, RUNNING, SUCCESS, FAILED, CANCELLED }
    public enum PipelineType { GITHUB_ACTIONS, JENKINS }
    public enum Stage { CHECKOUT, BUILD, TEST, DOCKER_BUILD, DEPLOY, COMPLETE }
}
