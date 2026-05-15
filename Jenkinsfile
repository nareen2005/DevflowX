pipeline {
    agent any

    tools {
        maven 'Maven-3.9'
        jdk 'JDK-21'
        nodejs 'Node-20'
    }

    environment {
        DOCKER_REGISTRY = 'devflowx'
        BACKEND_IMAGE = "${DOCKER_REGISTRY}/backend"
        FRONTEND_IMAGE = "${DOCKER_REGISTRY}/frontend"
        BUILD_VERSION = "${BUILD_NUMBER}"
    }

    stages {
        stage('📥 Clone Repository') {
            steps {
                echo '=== Cloning Repository ==='
                checkout scm
            }
        }

        stage('☕ Backend Build') {
            steps {
                echo '=== Building Backend ==='
                dir('backend') {
                    sh 'mvn clean compile -B'
                }
            }
        }

        stage('🧪 Run Backend Tests') {
            steps {
                echo '=== Running Tests ==='
                dir('backend') {
                    sh 'mvn test -B'
                }
            }
            post {
                always {
                    dir('backend') {
                        junit allowEmptyResults: true, testResults: 'target/surefire-reports/*.xml'
                    }
                }
            }
        }

        stage('📦 Package Backend') {
            steps {
                echo '=== Packaging Backend ==='
                dir('backend') {
                    sh 'mvn package -DskipTests -B'
                }
            }
        }

        stage('⚛️ Frontend Build') {
            steps {
                echo '=== Building Frontend ==='
                dir('frontend') {
                    sh 'npm ci'
                    sh 'npm run build'
                }
            }
        }

        stage('🐳 Build Docker Images') {
            parallel {
                stage('Backend Image') {
                    steps {
                        echo '=== Building Backend Docker Image ==='
                        dir('backend') {
                            sh "docker build -t ${BACKEND_IMAGE}:${BUILD_VERSION} -t ${BACKEND_IMAGE}:latest ."
                        }
                    }
                }
                stage('Frontend Image') {
                    steps {
                        echo '=== Building Frontend Docker Image ==='
                        dir('frontend') {
                            sh "docker build -t ${FRONTEND_IMAGE}:${BUILD_VERSION} -t ${FRONTEND_IMAGE}:latest ."
                        }
                    }
                }
            }
        }

        stage('🚀 Deploy with Docker Compose') {
            steps {
                echo '=== Deploying Application ==='
                sh 'docker-compose down --remove-orphans || true'
                sh 'docker-compose up -d --build'
            }
        }

        stage('✅ Health Check') {
            steps {
                echo '=== Running Health Checks ==='
                script {
                    sleep(time: 30, unit: 'SECONDS')
                    sh 'curl -f http://localhost:8080/api/actuator/health || exit 1'
                    sh 'curl -f http://localhost:3000 || exit 1'
                }
            }
        }
    }

    post {
        success {
            echo '✅ Pipeline completed successfully!'
            echo "Backend: ${BACKEND_IMAGE}:${BUILD_VERSION}"
            echo "Frontend: ${FRONTEND_IMAGE}:${BUILD_VERSION}"
        }
        failure {
            echo '❌ Pipeline failed!'
        }
        always {
            echo '🧹 Cleaning up workspace...'
            cleanWs()
        }
    }
}
