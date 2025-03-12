# Project README

This project consists of a **frontend** built with Angular and a **backend** that uses Node.js with a MySQL database. Follow the steps below to set up and run the project.

## **Prerequisites**

Before setting up the project, ensure you have the following installed on your machine:

- **Node.js**: Version `20.18.0`
- **npm**: Version `10.9.0`
- **Angular CLI**: Version `19.1.1`
- **Docker**: Installed and running


## **Environment Setup**

### 1. **Install Node.js and npm**
   - Download and install Node.js from [https://nodejs.org/](https://nodejs.org/).

### 2. **Install Angular CLI**
   - Install Angular CLI globally using npm:
     npm install -g @angular/cli@19.1.1
   - Verify the installation:
     ng version

### 3. **Install Docker**
   - Download and install Docker from [https://www.docker.com/get-started](https://www.docker.com/get-started).

## **Backend Setup**

### 1. **Run MySQL Using Docker**
   - Navigate to the `docker` folder in the backend project:
   - Start the MySQL container:
   - open docker
     run the command 'docker-compose up' 
   - This will start a MySQL database in a Docker container.

### 2. **Build and Run the Backend**
   - Open a new terminal in the root of the backend project:
     cd backend
   - Install dependencies:
     npm install
   - Build the project:
     npm run build
   - Run the backend server:
     npm run dev
   - The backend should now be running.
   - 
## **Frontend Setup**

### 1. **Run the Frontend**
   - Open a terminal in the root of the frontend project:
     cd frontend
   - Install dependencies:
     npm install
   - Start the Angular development server:
     npm start
   - The frontend should now be running.

### 2. **Access the Application**
     http://localhost:4200
   - You should see the application running.

## **Project Structure**

- **Backend**:
  - Contains the Node.js server and MySQL database setup.
  - The `docker` folder contains the `docker-compose.yml` file for running MySQL.

- **Frontend**:
  - Contains the Angular application.
  - The development server runs on `http://localhost:4200`.
    
Thank you for using this project! 🚀
