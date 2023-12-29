# Report on Web Application Development and Deployment

## Introduction

This report documents the significant stages involved in the development and deployment of our web application. Our primary objective was to create a web application using a CRUD API for managing user operations - Create, Read, Update, and Delete functionalities.

---

### 1. App Launch WebApp

![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/2afa7427-0ccf-48e0-8816-f287a6f09288)
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/8cc8b48b-adac-4966-8822-7e38c9cc2dbc)

We successfully developed the web application with essential features, leveraging a CRUD API for user management.

### 2. CI/CD Configuration

![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/8f553620-f612-4c6c-bbef-da111fbafbdf)

A diverse range of tests were conducted to ensure the application's functionality. Additionally, health checks were performed for Vagrant.
We established a CI/CD pipeline using GitHub Action and Azure, automating our deployment process.

### 3. Use of Vagrant/Iac

![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/51a8a313-8f9b-4d6b-9634-3743297b0f73)
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/a22ad81c-2124-49c0-bc09-3478bbd2fe03)
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/fcaf725c-5cd6-4726-b48d-a134ad67bc3e)
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/1f26d795-9b1f-4bb2-87ba-69085ac4715a)

The installation of Vagrant and Ansible was straightforward. Furthermore, we successfully connected to Redis.

### 4-5. Docker Usage

![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/4389632b-2cc4-45f1-8296-698a111fe2dd)
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/0c7eb008-85d4-41d9-8f84-de881510fb88)
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/fd235330-d653-4064-9e90-030882921eeb)

We created a Docker image for the application and deployed it to Docker Hub. Docker Compose facilitated linking the application components.

### 6. Kubernetes

Within Kubernetes, we associated the persistent volume with its claim and connected this claim to Redis. We also utilized ConfigMaps to manage the application deployment and environmental variables.
### Apply:
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/f61714ce-93aa-4289-b17f-0f1860780958)
### Get:
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/e80b939f-0984-4030-9eca-bee753341853)
### Service:
![image](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/118545694/23a15402-b5e2-49e8-a6ab-eb5332293745)

At present, the cluster operates seamlessly and maintains correct connections with the browser and Redis.

### [7. Make a service mesh using Istio](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/blob/master/istio/README.md)
