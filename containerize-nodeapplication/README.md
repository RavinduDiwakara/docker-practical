# Docker Practical – Containerization Guide

## Introduction

Docker is a platform used to package applications and their dependencies into lightweight, portable containers.

This practical demonstrates the basic concepts of Docker, including:

* Creating Docker images
* Creating and managing containers
* Port mapping
* Running containers in detached mode
* Starting and stopping containers
* Removing containers and images
* Using Docker volumes
* Using `.dockerignore`
* Image versioning using tags
* Pushing images to Docker Hub

---

# 1. `.dockerignore`

The `.dockerignore` file is used to specify which files and directories should be excluded from the Docker build context.

When you build a Docker image, Docker uses a **build context**, which normally includes all files and directories in the current directory and its subdirectories.

The `.dockerignore` file prevents unnecessary or sensitive files from being sent to Docker during the build process.

### Example `.dockerignore`

```text
node_modules
npm-debug.log
.git
.gitignore
.env
README.md
Dockerfile
```

### Why use `.dockerignore`?

It helps to:

* Reduce Docker build time
* Reduce the size of the build context
* Prevent unnecessary files from being copied
* Prevent sensitive files such as `.env` from being included

---

# 2. Create a Docker Image

To create a Docker image using a `Dockerfile`:

```bash
docker build -t image_name .
```

### Example

```bash
docker build -t node-image .
```

Explanation:

* `docker build` → Creates a Docker image
* `-t` → Assigns a name/tag to the image
* `node-image` → Image name
* `.` → Uses the current directory as the build context

---

# 3. View Docker Images

To see all Docker images:

```bash
docker images
```

You can also use:

```bash
docker image ls
```

Example output:

```text
REPOSITORY     TAG       IMAGE ID       CREATED       SIZE
node-image     latest    a36ef007f3c1   2 minutes ago  233MB
```

---

# 4. Create and Run a Container

To create a container from a Docker image:

```bash
docker run --name container_name -p 3000:5173 image_name
```

### Example

```bash
docker run --name node-container -p 5000:5000 node-image
```

### Port Mapping

The format is:

```text
-p HOST_PORT:CONTAINER_PORT
```

For example:

```bash
-p 5000:5000
```

means:

```text
Your computer:5000
        ↓
Container:5000
```

---

## Run Container in Detached Mode

To run a container in the background:

```bash
docker run --name container_name -p 3000:5173 -d image_name
```

Example:

```bash
docker run --name node-container -p 5000:5000 -d node-image
```

The `-d` option means **detached mode**.

The terminal is returned to you while the container continues running in the background.

---

# 5. View Running Containers

To see all currently running containers:

```bash
docker ps
```

Example:

```text
CONTAINER ID   IMAGE        PORTS
abc123456789   node-image   0.0.0.0:5000->5000/tcp
```

---

# 6. View All Containers

To see all containers, including stopped containers:

```bash
docker ps -a
```

---

# 7. Stop a Running Container

To stop a running container using its name:

```bash
docker stop container_name
```

Example:

```bash
docker stop node-container
```

You can also use the container ID:

```bash
docker stop container_id
```

Example:

```bash
docker stop abc123456789
```

---

# 8. Start a Stopped Container

To start an existing stopped container:

```bash
docker start container_name
```

Example:

```bash
docker start node-container
```

You do not need to configure the port mappings again because the port mappings were configured when the container was originally created.

For example, if the container was originally created using:

```bash
docker run --name node-container -p 5000:5000 node-image
```

you can later start it using:

```bash
docker start node-container
```

---

# 9. Remove a Docker Container

First, view all containers:

```bash
docker ps -a
```

Then remove a container:

```bash
docker container rm CONTAINER_ID_OR_NAME
```

Example:

```bash
docker container rm node-container
```

You can also use:

```bash
docker rm node-container
```

### Remove Multiple Containers

```bash
docker container rm CONTAINER_ID_OR_NAME CONTAINER_ID_OR_NAME
```

Example:

```bash
docker container rm container1 container2
```

### Force Remove a Running Container

```bash
docker rm -f container_name
```

---

# 10. Remove a Docker Image

First, view all images:

```bash
docker images
```

Then remove an image:

```bash
docker image rm IMAGE_ID_OR_TAG
```

Example:

```bash
docker image rm node-image
```

You can also use:

```bash
docker rmi node-image
```

### Force Remove an Image

```bash
docker rmi -f node-image
```

---

# 11. Remove Unused Docker Resources

To remove unused Docker resources:

```bash
docker system prune -a
```

This can remove unused:

* Containers
* Images
* Networks
* Build cache

### Warning

Use this command carefully because it can remove Docker resources that you may want to keep.

---

# 12. Docker Volumes

Docker volumes are used to persist and share data between the host machine and containers.

They are particularly useful during development because changes made to the source code can be reflected inside the container.

Example:

```bash
docker run --name container_name -p 5000:5000 --rm -v /app/node_modules -v ${PWD}:/app image_name
```

### Example

```bash
docker run --name node-container -p 5000:5000 --rm -v /app/node_modules -v ${PWD}:/app node-image
```

### Explanation

#### `--name`

Assigns a name to the container.

```text
--name node-container
```

#### `-p`

Maps the host port to the container port.

```text
-p 5000:5000
```

#### `--rm`

Automatically removes the container when it stops.

```text
--rm
```

This is useful when creating temporary development containers.

#### `-v`

Creates a volume mount.

```text
-v /app/node_modules
```

This keeps the container's `node_modules` directory separate from the host directory.

#### `${PWD}:/app`

Mounts the current directory into `/app` inside the container.

```text
${PWD}:/app
```

This allows changes made to the source code on the host machine to be available inside the container.

---

# 13. Versioning Docker Images

Docker images can be versioned using **tags**.

Instead of using only:

```text
node-image
```

you can specify a version:

```text
node-image:v1
```

---

## Add a Tag When Building an Image

```bash
docker build -t image_name:tag .
```

Example:

```bash
docker build -t node-image:v1 .
```

Another version:

```bash
docker build -t node-image:v2 .
```

This allows you to maintain multiple versions of the same image.

Example:

```text
node-image:v1
node-image:v2
node-image:v3
```

---

# 14. Create a Container Using a Specific Image Version

To create a container using a tagged image:

```bash
docker run --name container_name -p 5000:5000 image_name:tag
```

Example:

```bash
docker run --name node-container -p 5000:5000 node-image:v1
```

This specifically uses version `v1` of the image.

---

# 15. Docker Hub

Docker Hub is a cloud-based container registry provided by Docker.

It allows developers to:

* Store Docker images
* Share Docker images
* Download Docker images
* Manage different image versions
* Collaborate with other developers

For example:

```text
dockerhub_username/image_name:tag
```

Example:

```text
ravindudiwakara/node-new:v1
```

---

# 16. Login to Docker Hub

Before pushing an image, log in to Docker Hub:

```bash
docker login
```

Enter your Docker Hub username and password/token when requested.

---

# 17. Tag an Image for Docker Hub

The general format is:

```bash
docker tag image_name dockerhub_username/image_name:tag
```

Example:

```bash
docker tag node-new ravindudiwakara/node-new:v1
```

You can verify the tag using:

```bash
docker images
```

You should see something similar to:

```text
REPOSITORY                    TAG
node-new                      latest
ravindudiwakara/node-new     v1
```

---

# 18. Push an Image to Docker Hub

Use:

```bash
docker push dockerhub_username/image_name:tag
```

Example:

```bash
docker push ravindudiwakara/node-new:v1
```

After the push is completed, the image will be available in your Docker Hub repository.

---

# 19. Pull an Image from Docker Hub

Another computer can download the image using:

```bash
docker pull dockerhub_username/image_name:tag
```

Example:

```bash
docker pull ravindudiwakara/node-new:v1
```

---

# 20. Run an Image from Docker Hub

After pulling the image:

```bash
docker run --name node-container -p 5000:5000 ravindudiwakara/node-new:v1
```

The application can then be accessed through:

```text
http://localhost:5000
```

---

# 21. Complete Docker Workflow

The complete workflow can be summarized as:

```text
Dockerfile
     ↓
docker build
     ↓
Docker Image
     ↓
docker run
     ↓
Docker Container
     ↓
Test Application
     ↓
docker tag
     ↓
Docker Hub Image
     ↓
docker push
     ↓
Docker Hub
```

---

# 22. Common Docker Commands

| Purpose                 | Command                                         |
| ----------------------- | ----------------------------------------------- |
| Build image             | `docker build -t image_name .`                  |
| List images             | `docker images`                                 |
| Run container           | `docker run image_name`                         |
| Run in background       | `docker run -d image_name`                      |
| List running containers | `docker ps`                                     |
| List all containers     | `docker ps -a`                                  |
| Stop container          | `docker stop container_name`                    |
| Start container         | `docker start container_name`                   |
| Remove container        | `docker rm container_name`                      |
| Remove image            | `docker rmi image_name`                         |
| Login to Docker Hub     | `docker login`                                  |
| Tag image               | `docker tag image_name username/image_name:tag` |
| Push image              | `docker push username/image_name:tag`           |
| Pull image              | `docker pull username/image_name:tag`           |
| Clean unused resources  | `docker system prune -a`                        |

---

# 23. Learning Outcomes

Through this practical, I learned:

* The basic concepts of Docker
* How Docker images work
* How Docker containers work
* How to create a Docker image using a Dockerfile
* How to run a Node.js application inside a Docker container
* How to map host and container ports
* How to run containers in detached mode
* How to start and stop containers
* How to remove containers and images
* How `.dockerignore` works
* How Docker volumes work
* How to version Docker images using tags
* How to push Docker images to Docker Hub
* How to pull Docker images from Docker Hub
* How to run a Docker Hub image on another machine

---

# Author

**Ravindu Diwakara**

Docker Practical Project
<img width="1555" height="286" alt="Screenshot 2026-08-14 195432" src="https://github.com/user-attachments/assets/9b437d4a-f5ce-465a-8fa5-13c4ebf9c9a7" />
<img width="1612" height="606" alt="Screenshot 2026-08-14 192936" src=<img width="1580" height="400" alt="Screenshot 2026-08-14 195643" src="https://github.com/user-attachments/assets/c2d701c0-ace0-4b73-a88b-c0b80a70feb4" />
"https://github.com/user-attachments/assets/2b4509c7-ab4f-44f1-b468-6b412842ba6d" />
<img width="1576" height="731" alt="Screenshot 2026-08-14 192929" src="https://github.com/user-attachments/assets/4b0b7daa-e959-4b0f-ba2d-11517d213848" />
<img width="1602" height="849" alt="Screenshot 2026-08-14 192908" src="https://github.com/user-attachments/assets/8483762b-e8a7-4e2a-8768-0139179f72f4" />
<img width="1225" height="204" alt="Screenshot 2026-08-14 192857" src="https://github.com/user-attachments/assets/ada8739a-cc18-404a-a439-d825173d1bb4" />
<img width="1860" height="979" alt="Screenshot 2026-08-14 192613" src="https://github.com/user-attachments/assets/4630077f-0765-44c1-90ec-c8c6c4fedda9" />
<img width="1441" height="459" alt="Screenshot 2026-08-14 192553" src="https://github.com/user-attachments/assets/4aec0aac-50fe-4193-99b5-7383e660a18c" />
