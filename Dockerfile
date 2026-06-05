FROM node:22

WORKDIR /app

# Copy package.json and package-lock.json to the container

COPY package*.json ./

# Install dependencies

RUN npm ci

# Copy the rest of the application code to the container

COPY src/index.js index.js

# Expose the port that the application will run on

EXPOSE 3000

# Start the application

CMD ["node", "index.js"]

