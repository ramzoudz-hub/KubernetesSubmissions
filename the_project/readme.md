# The Project – Kubernetes Exercise 1.5

## 1. Create a Kubernetes Cluster

First, we created a local Kubernetes cluster using **k3d**:

```bash
k3d cluster create mycluster
```

This creates a Kubernetes cluster named `mycluster`.

## 2. Build the Docker Image

Next, we created a `Dockerfile` for our Node.js application.

Then, we built the Docker image locally:

```bash
docker build -t the-project .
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
kubectl logs -l app=the-project
```

## 5. Access the Application Using Port Forwarding

Since the application is running inside the Kubernetes cluster, we need to forward a local port to the container port.

Run:

```bash
kubectl port-forward deployment/the-project 3000:3000
```

**Note:** Replace `the-project` with your Deployment name if it is different.

This forwards traffic from port `3000` on our local machine to port `3000` in the Deployment's pod.

Now, open the following URL in your browser:

```text
http://localhost:3000/
```

You should be able to access the application locally.
