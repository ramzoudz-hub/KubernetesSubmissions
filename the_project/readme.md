# The Project – Kubernetes Exercise 1.4


## 1. Build the Docker Image

First, we created a `Dockerfile` for our Node.js application.

Then, we built the Docker image locally:

```bash
docker build -t the-project:1.6 .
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

