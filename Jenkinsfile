
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Repository checked out successfully'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                sh '''
                    docker run --rm \
                      --ipc=host \
                      -v "$WORKSPACE:/app" \
                      -w /app \
                      mcr.microsoft.com/playwright:v1.64.1-noble-arm64 \
                      bash -c "npm ci && npx playwright test"
                '''
            }
        }
    }
}
