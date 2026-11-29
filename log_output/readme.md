# Log Output – Kubernetes Exercise 1

## Overview

In this exercise, we created a simple Node.js application that generates log output, containerized it using Docker, and deployed it inside a local Kubernetes cluster using **k3d**.

## 1. Create a Kubernetes Cluster

First, we used **k3d** to create a local Kubernetes cluster:

```bash
k3d cluster create mycluster
```

This creates a Kubernetes cluster named `mycluster`.

## 2. Build the Docker Image

Next, we created a `Dockerfile` for our Node.js application.

Then, we built the Docker image locally:

```bash
docker build -t log-output .
```

The image is now available locally.

**Note:** We have two options for using the image:

- Push it to Docker Hub so it can be accessed remotely.
- Keep it locally and use it directly.

For this exercise, we decided to use the local image.

## 3. Create the Kubernetes Deployment

We created a `deployment.yaml` file inside the `manifests` directory to define how Kubernetes should deploy our application.

We applied the configuration using:

```bash
kubectl apply -f manifests/deployment.yaml
```

This tells Kubernetes to create the resources defined in the manifest.

## 4. Verify the Deployment

To check whether the deployment was created successfully:

```bash
kubectl get deployments
```

To check the running pods:

```bash
kubectl get pods
```

To view the application logs:

```bash
kubectl logs -l app=log-output
```
