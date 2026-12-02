Exercise 1.7 – Log Output

Solution

The goal of this exercise is to deploy the "log-output" application inside a Kubernetes cluster using K3d and Docker.

1. Create the Kubernetes Cluster

First, create a K3d cluster and expose port "2000" on the host, connected to port "80" through the load balancer.

k3d cluster create -p 2000:80@loadbalancer

2. Build the Docker Image

Build the Docker image of the application and give it the name "log-output" with version "1.7".

docker build -t log-output:1.7 .

3. Import the Image into K3d

Import the image into the K3d cluster so that Kubernetes can use it without pulling it from Docker Hub.

k3d image import log-output:1.7

4. Deploy the Application

Apply the Kubernetes manifests located in the "manifests" directory.

kubectl apply -f ./manifests

This creates the Kubernetes resources defined in the manifest files, such as Deployments and Services.

5. Verify the Deployment

Check whether the pods are running:

kubectl get pods

Check the deployments:

kubectl get deployments

Check the application logs:

kubectl logs deployment/log-output

If the deployment contains multiple replicas, you can also check the logs of a specific pod using its name.

Conclusion

The "log-output" application has been built, imported into the K3d cluster, and deployed using Kubernetes manifests.

The final step is to verify that the pods are running correctly and that the application is producing the expected logs.
