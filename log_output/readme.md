# Log Output – Kubernetes Exercise 1.3

## Overview

In this exercise, we created a simple Node.js application that generates log output, containerized it using Docker, and deployed it inside a local Kubernetes cluster using **k3d**.

## 1. Build the Docker Image

First, we created a `Dockerfile` for our Node.js application.

Then, we built the Docker image locally:

```bash
docker build -t log-output .
```

The image is now available locally.

**Note:** We have two options for using the image:

- Push it to Docker Hub so it can be accessed remotely.
- Keep it locally and use it directly.

For this exercise, we decided to use the local image.

## 2. Create a Kubernetes Cluster

We used **k3d** to create a local Kubernetes cluster:

```bash
k3d cluster create mycluster
```

This creates a Kubernetes cluster named `mycluster`.&#x20;

but in my practice i created it first before anything else.

## 3. 
