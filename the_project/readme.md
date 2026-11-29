# The Project – Kubernetes Exercise 1.6

## 1. Create a Kubernetes Cluster

First, we created a local Kubernetes cluster using **k3d** with port mapping:

```bash
k3d cluster create mycluster -p 8082:30080@agent:0 -a 1
```

This creates a cluster named `mycluster` and maps port `8082` on the host machine to port `30080` on the Kubernetes agent node.

## 2. Build the Docker Image

We created a `Dockerfile` for our Node.js application.

Then, we built the Docker image locally:

```bash
docker build -t the-project:1.6 .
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

## 4. Create the NodePort Service

After creating the Deployment, we applied the NodePort Service configuration using:

```bash
kubectl apply -f manifests/NodePort_service.yaml
```

This creates a Service that exposes the application through a NodePort.

The Service uses port `30080`, which is mapped to port `8082` on the host machine through the k3d cluster configuration.

## 5. Verify the Deployment

To check whether the Deployment was created successfully:

```bash
kubectl get deployments
```

To check the running Pods:

```bash
kubectl get pods
```

To check the Service:

```bash
kubectl get services
```

To view the application logs:

```bash
kubectl logs -l app=log-output
```

## 6. Access the Application

Since we mapped host port `8082` to NodePort `30080`, we can access the application through:

```text
http://localhost:8082
```
