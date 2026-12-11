
pipeline {
    agent any

    triggers {
        pollSCM('* * * * *')
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'npm ci'
                echo 'Dependencies installed successfully'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t node-cicd-demo:latest .'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f jenkins-node-app || true
                    docker run -d \
                      --name jenkins-node-app \
                      -p 3000:3000 \
                      node-cicd-demo:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'Jenkins CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'Jenkins CI/CD Pipeline failed!'
        }
    }
}
