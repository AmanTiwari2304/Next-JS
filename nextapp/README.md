# Next.js Docker Setup

This README provides instructions on how to dockerize your Next.js application located in the `nextapp` folder.

## Project Structure

```
nextapp
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
├── README.md
├── app
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── proxy.ts
│   ├── api
│   │   └── users
│   ├── forgotPassword
│   │   └── page.tsx
│   ├── login
│   │   └── page.tsx
│   ├── profile
│   │   └── page.tsx
│   ├── resetPassword
│   │   └── page.tsx
│   ├── signup
│   │   └── page.tsx
│   └── verifyemail
│       └── page.tsx
├── public
├── dbConfig
│   └── dbConfig.ts
├── helper
│   ├── getDataFromToken.ts
│   └── mailer.ts
└── models
    └── userModel.js
```

## Docker Setup

### 1. Dockerfile

This file defines the environment for your application. Here’s a sample Dockerfile for a Next.js app:

```
# Use the official Node.js image as a base
FROM node:16

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package.json ./
COPY package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the Next.js application
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
```

### 2. docker-compose.yml

This file allows you to define and run multi-container Docker applications. Here’s a sample configuration:

```
version: '3.8'

services:
  nextapp:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    volumes:
      - .:/app
    command: npm start
```

### 3. .dockerignore

This file specifies which files and directories should be ignored by Docker when building the image. Here’s a sample `.dockerignore` file:

```
node_modules
.next
npm-debug.log
Dockerfile
docker-compose.yml
.env
```

## Steps to Build and Run the Docker Container

1. **Navigate to the project directory**:
   Open your terminal and navigate to the `nextapp` directory.

2. **Build the Docker image**:
   Run the following command to build the Docker image:
   ```
   docker-compose build
   ```

3. **Run the Docker container**:
   After building the image, you can run the container using:
   ```
   docker-compose up
   ```

4. **Access the application**:
   Open your web browser and go to `http://localhost:3000` to access your Next.js application.

## Summary of Files

- **Dockerfile**: Defines the environment and instructions for building the Docker image.
- **docker-compose.yml**: Configures the services, ports, and environment variables for the application.
- **.dockerignore**: Specifies files and directories to be excluded from the Docker image.

This setup will allow you to run your Next.js application in a Docker container, making it easier to manage dependencies and deployment.