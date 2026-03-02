# Use the official Node image
FROM node:20-slim

# Set the working directory
WORKDIR /app

# Install nodemon globally
RUN npm install -g nodemon

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# We don't COPY the source code here for development 
# because we will mount it as a volume.

# Start the application with nodemon
CMD ["nodemon", "--legacy-watch", "index.js"]