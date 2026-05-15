package com.devflowx.config;

import com.devflowx.entity.*;
import com.devflowx.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final SprintRepository sprintRepository;
    private final TaskRepository taskRepository;
    private final PipelineRepository pipelineRepository;
    private final ContainerRepository containerRepository;
    private final NotificationRepository notificationRepository;
    private final ActivityLogRepository activityLogRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;
        log.info("Seeding database with sample data...");
        seedData();
        log.info("Database seeding completed.");
    }

    private void seedData() {
        // Users
        User admin = userRepository.save(User.builder()
                .username("admin").email("admin@devflowx.com")
                .password(passwordEncoder.encode("admin123"))
                .fullName("Alex Johnson").role(User.Role.ADMIN)
                .department("Engineering").bio("Platform Administrator").build());

        User manager = userRepository.save(User.builder()
                .username("sarah").email("sarah@devflowx.com")
                .password(passwordEncoder.encode("manager123"))
                .fullName("Sarah Williams").role(User.Role.MANAGER)
                .department("Product").bio("Product Manager").build());

        User dev1 = userRepository.save(User.builder()
                .username("mike").email("mike@devflowx.com")
                .password(passwordEncoder.encode("dev123"))
                .fullName("Mike Chen").role(User.Role.DEVELOPER)
                .department("Backend").bio("Senior Backend Developer").build());

        User dev2 = userRepository.save(User.builder()
                .username("emily").email("emily@devflowx.com")
                .password(passwordEncoder.encode("dev123"))
                .fullName("Emily Davis").role(User.Role.DEVELOPER)
                .department("Frontend").bio("Frontend Developer").build());

        User dev3 = userRepository.save(User.builder()
                .username("raj").email("raj@devflowx.com")
                .password(passwordEncoder.encode("dev123"))
                .fullName("Raj Patel").role(User.Role.DEVELOPER)
                .department("DevOps").bio("DevOps Engineer").build());

        // Projects
        Project p1 = Project.builder()
                .name("DevFlowX Platform").description("Main platform development")
                .projectKey("DFX").priority(Project.Priority.HIGH).status(Project.Status.ACTIVE)
                .startDate(LocalDate.now().minusMonths(2)).endDate(LocalDate.now().plusMonths(4))
                .owner(admin).build();
        p1.getMembers().addAll(List.of(admin, manager, dev1, dev2, dev3));
        p1 = projectRepository.save(p1);

        Project p2 = Project.builder()
                .name("Mobile App").description("Cross-platform mobile application")
                .projectKey("MOB").priority(Project.Priority.MEDIUM).status(Project.Status.ACTIVE)
                .startDate(LocalDate.now().minusWeeks(3)).endDate(LocalDate.now().plusMonths(6))
                .owner(manager).build();
        p2.getMembers().addAll(List.of(manager, dev2, dev3));
        p2 = projectRepository.save(p2);

        Project p3 = Project.builder()
                .name("API Gateway").description("Microservices API Gateway")
                .projectKey("AGW").priority(Project.Priority.CRITICAL).status(Project.Status.ACTIVE)
                .startDate(LocalDate.now().minusMonths(1)).endDate(LocalDate.now().plusMonths(3))
                .owner(dev1).build();
        p3.getMembers().addAll(List.of(dev1, dev3, admin));
        p3 = projectRepository.save(p3);

        // Sprints
        Sprint s1 = sprintRepository.save(Sprint.builder()
                .name("Sprint 1 - Foundation").goal("Setup core infrastructure")
                .status(Sprint.Status.COMPLETED).project(p1)
                .startDate(LocalDate.now().minusWeeks(4)).endDate(LocalDate.now().minusWeeks(2)).build());

        Sprint s2 = sprintRepository.save(Sprint.builder()
                .name("Sprint 2 - Auth & Dashboard").goal("Implement authentication and main dashboard")
                .status(Sprint.Status.ACTIVE).project(p1)
                .startDate(LocalDate.now().minusWeeks(2)).endDate(LocalDate.now().plusWeeks(1)).build());

        Sprint s3 = sprintRepository.save(Sprint.builder()
                .name("Sprint 3 - Features").goal("Build core features")
                .status(Sprint.Status.PLANNING).project(p1)
                .startDate(LocalDate.now().plusWeeks(1)).endDate(LocalDate.now().plusWeeks(3)).build());

        // Tasks
        String[][] tasks = {
            {"Setup Spring Boot project", "DONE", "HIGH", "TASK", "3"},
            {"Configure PostgreSQL", "DONE", "HIGH", "TASK", "2"},
            {"Implement JWT Authentication", "DONE", "CRITICAL", "STORY", "8"},
            {"Create User entity and repository", "DONE", "HIGH", "TASK", "3"},
            {"Design database schema", "DONE", "HIGH", "TASK", "5"},
            {"Implement login/signup API", "IN_PROGRESS", "HIGH", "STORY", "5"},
            {"Create React project with Vite", "IN_PROGRESS", "HIGH", "TASK", "2"},
            {"Build sidebar navigation", "IN_PROGRESS", "MEDIUM", "TASK", "3"},
            {"Implement dashboard layout", "TODO", "HIGH", "STORY", "5"},
            {"Create analytics charts", "TODO", "MEDIUM", "TASK", "5"},
            {"Build Kanban board UI", "TODO", "HIGH", "STORY", "8"},
            {"Add drag-and-drop support", "TODO", "MEDIUM", "TASK", "5"},
            {"Implement project CRUD", "BACKLOG", "MEDIUM", "TASK", "5"},
            {"Create sprint management", "BACKLOG", "MEDIUM", "STORY", "8"},
            {"Build CI/CD pipeline view", "BACKLOG", "LOW", "STORY", "8"},
            {"Docker monitoring dashboard", "BACKLOG", "LOW", "TASK", "5"},
            {"Fix login redirect bug", "TESTING", "HIGH", "BUG", "2"},
            {"Optimize API response times", "TESTING", "MEDIUM", "TASK", "3"},
            {"Add unit tests for auth", "TODO", "HIGH", "TASK", "5"},
            {"Setup Docker Compose", "BACKLOG", "MEDIUM", "TASK", "3"},
        };

        User[] assignees = {dev1, dev1, dev1, dev1, admin, dev1, dev2, dev2, dev2, dev2, dev2, dev2, dev1, manager, dev3, dev3, dev1, dev1, dev1, dev3};

        for (int i = 0; i < tasks.length; i++) {
            taskRepository.save(Task.builder()
                    .title(tasks[i][0])
                    .description("Detailed description for: " + tasks[i][0])
                    .status(Task.Status.valueOf(tasks[i][1]))
                    .priority(Task.Priority.valueOf(tasks[i][2]))
                    .type(Task.TaskType.valueOf(tasks[i][3]))
                    .storyPoints(Integer.parseInt(tasks[i][4]))
                    .dueDate(LocalDate.now().plusDays(i * 2))
                    .project(p1)
                    .sprint(i < 5 ? s1 : (i < 12 ? s2 : s3))
                    .assignee(assignees[i])
                    .reporter(admin)
                    .build());
        }

        // Pipelines
        String[][] pipelineData = {
            {"Build & Deploy v1.2.0", "SUCCESS", "main", "a1b2c3d", "feat: add dashboard analytics", "180"},
            {"Build & Deploy v1.1.9", "SUCCESS", "main", "e4f5g6h", "fix: resolve auth token refresh", "156"},
            {"Feature Branch Build", "FAILED", "feature/kanban", "i7j8k9l", "feat: implement drag and drop", "92"},
            {"Build & Deploy v1.1.8", "SUCCESS", "main", "m0n1o2p", "chore: update dependencies", "145"},
            {"PR Validation #42", "RUNNING", "feature/analytics", "q3r4s5t", "feat: add burndown charts", "0"},
            {"Build & Deploy v1.1.7", "SUCCESS", "main", "u6v7w8x", "feat: add notification system", "167"},
            {"Security Scan", "SUCCESS", "main", "y9z0a1b", "chore: security patches", "210"},
            {"Feature Branch Build", "FAILED", "feature/docker-monitor", "c2d3e4f", "feat: container monitoring", "45"},
            {"Nightly Build", "SUCCESS", "develop", "g5h6i7j", "merge: sprint-2 features", "198"},
            {"Build & Deploy v1.1.6", "SUCCESS", "main", "k8l9m0n", "feat: project management", "172"},
        };

        for (int i = 0; i < pipelineData.length; i++) {
            Pipeline p = Pipeline.builder()
                    .name(pipelineData[i][0])
                    .status(Pipeline.Status.valueOf(pipelineData[i][1]))
                    .type(i % 2 == 0 ? Pipeline.PipelineType.GITHUB_ACTIONS : Pipeline.PipelineType.JENKINS)
                    .branch(pipelineData[i][2])
                    .commitHash(pipelineData[i][3])
                    .commitMessage(pipelineData[i][4])
                    .triggeredBy(i % 3 == 0 ? "admin" : (i % 3 == 1 ? "sarah" : "mike"))
                    .duration(Integer.parseInt(pipelineData[i][5]))
                    .currentStage(pipelineData[i][1].equals("RUNNING") ? Pipeline.Stage.TEST : Pipeline.Stage.COMPLETE)
                    .project(p1)
                    .build();
            if (!pipelineData[i][1].equals("RUNNING")) {
                p.setCompletedAt(LocalDateTime.now().minusHours(i * 6));
            }
            pipelineRepository.save(p);
        }

        // Containers
        containerRepository.saveAll(List.of(
            ContainerStatus.builder().containerId("abc123def456").name("devflowx-backend")
                .image("devflowx/backend:latest").status(ContainerStatus.Status.RUNNING)
                .cpuUsage(23.5).memoryUsage(256.0).memoryLimit(512L)
                .restartCount(0).ports("8080:8080").network("devflowx-net")
                .project(p1).startedAt(LocalDateTime.now().minusDays(2)).build(),
            ContainerStatus.builder().containerId("def456ghi789").name("devflowx-frontend")
                .image("devflowx/frontend:latest").status(ContainerStatus.Status.RUNNING)
                .cpuUsage(8.2).memoryUsage(128.0).memoryLimit(256L)
                .restartCount(0).ports("3000:80").network("devflowx-net")
                .project(p1).startedAt(LocalDateTime.now().minusDays(2)).build(),
            ContainerStatus.builder().containerId("ghi789jkl012").name("postgres-db")
                .image("postgres:16-alpine").status(ContainerStatus.Status.RUNNING)
                .cpuUsage(12.8).memoryUsage(384.0).memoryLimit(1024L)
                .restartCount(1).ports("5432:5432").network("devflowx-net")
                .project(p1).startedAt(LocalDateTime.now().minusDays(5)).build(),
            ContainerStatus.builder().containerId("jkl012mno345").name("redis-cache")
                .image("redis:7-alpine").status(ContainerStatus.Status.RUNNING)
                .cpuUsage(3.1).memoryUsage(64.0).memoryLimit(128L)
                .restartCount(0).ports("6379:6379").network("devflowx-net")
                .project(p1).startedAt(LocalDateTime.now().minusDays(5)).build(),
            ContainerStatus.builder().containerId("mno345pqr678").name("nginx-proxy")
                .image("nginx:alpine").status(ContainerStatus.Status.RUNNING)
                .cpuUsage(1.5).memoryUsage(32.0).memoryLimit(64L)
                .restartCount(0).ports("80:80,443:443").network("devflowx-net")
                .project(p1).startedAt(LocalDateTime.now().minusDays(3)).build(),
            ContainerStatus.builder().containerId("pqr678stu901").name("jenkins-server")
                .image("jenkins/jenkins:lts").status(ContainerStatus.Status.STOPPED)
                .cpuUsage(0.0).memoryUsage(0.0).memoryLimit(2048L)
                .restartCount(3).ports("8081:8080").network("devflowx-net")
                .project(p1).startedAt(LocalDateTime.now().minusDays(1)).build()
        ));

        // Notifications
        notificationRepository.saveAll(List.of(
            Notification.builder().title("Sprint 2 Started").message("Sprint 2 - Auth & Dashboard is now active")
                .type(Notification.Type.SPRINT).user(admin).link("/sprints").build(),
            Notification.builder().title("Build Failed").message("Feature/kanban branch build failed")
                .type(Notification.Type.PIPELINE).user(admin).link("/pipelines").build(),
            Notification.builder().title("Task Assigned").message("You've been assigned: Build Kanban Board UI")
                .type(Notification.Type.TASK).user(dev2).link("/kanban").build(),
            Notification.builder().title("Deploy Success").message("v1.2.0 deployed successfully to production")
                .type(Notification.Type.SUCCESS).user(admin).link("/pipelines").build(),
            Notification.builder().title("New Team Member").message("Raj Patel has joined API Gateway project")
                .type(Notification.Type.INFO).user(admin).link("/team").build()
        ));

        // Activity Logs
        activityLogRepository.saveAll(List.of(
            ActivityLog.builder().action("Created project").details("DevFlowX Platform project created")
                .entityType(ActivityLog.EntityType.PROJECT).entityId(p1.getId()).user(admin).project(p1).build(),
            ActivityLog.builder().action("Started sprint").details("Sprint 2 - Auth & Dashboard started")
                .entityType(ActivityLog.EntityType.SPRINT).entityId(s2.getId()).user(manager).project(p1).build(),
            ActivityLog.builder().action("Completed task").details("JWT Authentication implementation completed")
                .entityType(ActivityLog.EntityType.TASK).user(dev1).project(p1).build(),
            ActivityLog.builder().action("Deployed").details("v1.2.0 deployed to production")
                .entityType(ActivityLog.EntityType.PIPELINE).user(dev3).project(p1).build(),
            ActivityLog.builder().action("Added member").details("Emily Davis added to DevFlowX Platform")
                .entityType(ActivityLog.EntityType.USER).user(admin).project(p1).build()
        ));
    }
}
