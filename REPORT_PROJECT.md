# Report on Web Application Development and Deployment

## Introduction

This report documents the significant stages involved in the development and deployment of our web application. Our primary objective was to create a web application using a CRUD API for managing user operations - Create, Read, Update, and Delete functionalities.

---

### App Launch WebApp

![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/2afa7427-0ccf-48e0-8816-f287a6f09288)


We successfully developed the web application with essential features, leveraging a CRUD API for user management.

### Application Testing

![Various tests screenshot](link_to_screenshot_2.png)

A diverse range of tests were conducted to ensure the application's functionality. Additionally, health checks were performed for Vagrant.

### CI/CD Configuration

![GitHub Action and Azure CI/CD setup screenshot](link_to_screenshot_3.png)

We established a CI/CD pipeline using GitHub Action and Azure, automating our deployment process.

### Use of Vagrant

![Vagrant installation and execution screenshot](link_to_screenshot_4.png)

The installation of Vagrant and Ansible was straightforward. Furthermore, we successfully connected to Redis.

### Docker Usage

![Docker image creation and deployment screenshot](link_to_screenshot_5.png)

We created a Docker image for the application and deployed it to Docker Hub. Docker Compose facilitated linking the application components.

### Kubernetes Configuration

![Kubernetes configuration screenshot](link_to_screenshot_6.png)

Within Kubernetes, we associated the persistent volume with its claim and connected this claim to Redis. We also utilized ConfigMaps to manage the application deployment and environmental variables.

### Current State of Kubernetes Cluster

![Current Kubernetes cluster status screenshot](link_to_screenshot_7.png)

At present, the cluster operates seamlessly and maintains correct connections with the browser and Redis.

---

This report highlights the diverse stages completed during the development and deployment of the web application, showcasing the progress achieved at each step.

Please replace the placeholder links with your actual screenshots to accurately represent your work.
