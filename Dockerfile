FROM node:20-alpine

# Use an official Node.js runtime as the base image
FROM node:18-alpine


# Create app directory
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose port 3000 for the container
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
