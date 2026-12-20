
# Stage 1: Build the application
FROM node:24-slim AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy remaining source code and configuration
COPY . .

# Build TypeScript application
RUN npm run build


# Stage 2: Create the final image
FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

# Copy built application
COPY --from=build /app .

CMD ["/app/dist/server.js"]
