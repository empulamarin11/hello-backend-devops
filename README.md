🚀 Hello World Backend – AWS DevOps Project

This project demonstrates a complete DevOps backend architecture using Node.js, Docker, Terraform, AWS, and GitHub Actions.
The backend application is deployed behind an Application Load Balancer and managed by an Auto Scaling Group across multiple Availability Zones.

🧱 Architecture Overview

Node.js Backend serving a simple Hello World page

Docker containerization

Application Load Balancer (ALB) for traffic distribution

Auto Scaling Group (ASG) with 3–7 EC2 instances

Multi-AZ deployment for high availability

Infrastructure as Code using Terraform

CI/CD pipeline using GitHub Actions

AWS EC2 Instance Metadata (IMDSv2) to display the real instance IP