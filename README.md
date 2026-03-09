# 3 Tier Application (Docker):

---

#### About the Project:

In this project, I built a containerized three-tier application architecture using Docker to understand how modern applications are structured and deployed. The application simulates a simple inventory management platform where users can view and add products through a web interface.

I designed the system with three layers: a frontend UI served by Nginx, a backend API built using Node.js and Express, and a PostgreSQL database for persistent data storage. Each component runs in its own container and communicates through Docker networking, replicating how services interact in real-world production environments.

I also used Docker Compose to orchestrate the entire setup so that all services can be built and started together with a single command. Through this project, I aimed to demonstrate my understanding of  three-tier architecture, containerization, service communication, and core DevOps practices.

#### Architecture:

![1773062013233](image/README/1773062013233.png)

---



#### Phase 1: Project setup

![1773050920004](image/README/1773050920004.png)

---



#### Phase 2: Database Creation (Database Layer)

![1773050952878](image/README/1773050952878.png)

![1773051786986](image/README/1773051786986.png)

![1773051814244](image/README/1773051814244.png)

![1773052033280](image/README/1773052033280.png)

In the previous command I have give the wrong path of the init.sql. It is under the database folder and not the main git directory.

Therefore the container is not created and exited very soon.

The issue in command and the error in logs:

![1773052920629](image/README/1773052920629.png)

We can see that the init.sql was a folder and not a file therefore it was not used by the container to create a database and a table.

![1773052770514](image/README/1773052770514.png)

Handy command (1): docker logs "container-name"

This command shows the logs of the container while creation and even when the container is running.

Handy command (2): docker rm "container-name"

Since the container is already present by the name, we have to first remove the container then recreate it again.

![1773053196369](image/README/1773053196369.png)

What is docker-entrypoint-initdb.d/init.sql?

This is the startup path that the postgres container looks for to initialise a database and create tables.

So, we are mounting the init.sql file that we created inside docker container so that it can execute the script according to the instructions in the init.sql.

The container started successfully.

![1773053291364](image/README/1773053291364.png)

We check if the database is created successfully and can get the data from the init.sql file.

So we execute into the container and execute the SQL command to retrieve the records.

![1773053291364](image/README/1773053291364.png)

---



#### Phase 3: Backend API (Application Layer)

![1773054042697](image/README/1773054042697.png)

Navigating to the backend folder and initialising the node project.

This helps us to create a package.json which will contain further dependencies related to the project.

![1773054142573](image/README/1773054142573.png)

Installing the necessary dependencies:

- express is used build RESTful APIs.
- cors is used to allow frontend requests.
- pg is used to connect to PostgreSQL.

![1773054399770](image/README/1773054399770.png)

Application logic (/backend/server.js) to create a product and retrieve a product.

- An SQL pool is created that helps to open the connection and perform the query.
- Since the DB container is already running in the localhost, node sees that port and makes the connection to the DB.

![1773055487665](image/README/1773055487665.png)

Here we can see that the node is not able to start the server and it exits the very next instant.

I decided to see what exists on port 5000.

![1773055615367](image/README/1773055615367.png)

This is a verbose curl command and it is used to give all the information regarding the request and the response. 

Therefore the problem was that the port was already occupied by my mac AirTune process.

Changed port and testing:

- GET request

![1773055812352](image/README/1773055812352.png)

![1773055991777](image/README/1773055991777.png)

- POST request

![1773056102373](image/README/1773056102373.png)

![1773056121271](image/README/1773056121271.png)

Now the application is running and can retrieve data from the DB.

![1773056188034](image/README/1773056188034.png)

The data is written into the database successfully.

---

#### Phase 4: Dockerising the Backend Application

![1773056461825](image/README/1773056461825.png)

Explanation of the Dockerfile:

- FROM node:18 is the base image (OS) of the container.
- /app is the working directory for the container to run the application.
- COPYing all dependencies of the project to /app directory.
- Install all the packages (This order is crucial because the dependencies are required for the application to run properly).
- COPY the rest of the files in backend folder to the /app folder.
- EXPOSE the port of docker container to access the application inside it.
- CMD helps us to execute and run the application.

Dockerfile for backend logic server.js so that the backend container can reach the DB container through Docker Netwroking and not localhost.

![1773056817197](image/README/1773056817197.png)

![1773057089027](image/README/1773057089027.png)

The image is now created.

Now we have to run the DB container in a user defined docker network and run the inventory-backend container in the same network so that the connection is not through localhost anymore.

![1773057310962](image/README/1773057310962.png)

- Stopping and deleting the inventory-db container.
- Creating a custom docker network.
- Rerunning the container with the created docker network.
- *Accidentally ran the command inside backend folder, should have run in main project directory*

![1773057586318](image/README/1773057586318.png)

Issue:

![1773057960569](image/README/1773057960569.png)

The host was named inventory_db in the server.js code but the container name of DB was inventory-db. Therefore it could not reach that host. 

Again the logs command was used to see the logs of the backend container.

![1773058046106](image/README/1773058046106.png)

Now, Both DB and backend logic is containerised and Backend can communicate with the DB container for data.

---

#### Phase 5: Frontend Logic

![1773058622841](image/README/1773058622841.png)

![1773058522418](image/README/1773058522418.png)

The frontend app can reach the backend app because the docker container exposed port 3001 while creating the container.

This was done to test the connectivity locally. In next steps we will dockerise the frontend application and use docker compose to combine the entire logic.

![1773058952688](image/README/1773058952688.png)

Dockerfile for the frontend application.

- FROM nginx:alpine is the base image of nginx web server.
- COPYing the index.html file inside nginx default startup path.
- Expose the port for end users.

![1773059081273](image/README/1773059081273.png)

Building the frontend image using the Dockerfile and Docker CLI command.

![1773059435134](image/README/1773059435134.png)

All the 3 applications are containerised and the entire flow is connected with each other.

---

#### Phase 6: Docker Compose

We have been manually running all the containers after every change in application or debugging which is a *Toil*.

We will create a docker compose file that does all these in a single docker compose up command which reduces the manual work and makes the application build easy.

docker-compose.yml

![1773059767939](image/README/1773059767939.png)

![1773060015590](image/README/1773060015590.png)

![1773060122351](image/README/1773060122351.png)

![1773060172803](image/README/1773060172803.png)

The 3 tier dockerise application is built and executed successfully.
