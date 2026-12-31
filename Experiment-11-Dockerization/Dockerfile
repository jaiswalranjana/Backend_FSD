# Experiment 11: Production-friendly Node.js Dockerfile
FROM node:22-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy dependency manifests first for better Docker layer caching
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source files
COPY models ./models
COPY server.js ./

# Set production environment defaults
ENV NODE_ENV=production
ENV PORT=5002

# Drop root privileges for security
USER node

# Expose HTTP port
EXPOSE 5002

# Container healthcheck against /health endpoint
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:5002/health || exit 1

# Start the Node.js server
CMD ["node", "server.js"]
