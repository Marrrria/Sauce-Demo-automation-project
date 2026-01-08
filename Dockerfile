# Use official Node.js base image
FROM node:18-bookworm

# Set working directory
WORKDIR /app

# Install system dependencies required by Playwright
RUN apt-get update && apt-get install -y \
    libnss3 \
    libnspr4 \
    libdbus-1-3 \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libxkbcommon0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    libgbm1 \
    libpango-1.0-0 \
    libpangocairo-1.0-0 \
    libasound2 \
    libatspi2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Copy package.json and package-lock.json
COPY package*.json ./

# Install npm dependencies
RUN npm ci --omit=optional

# Install Playwright browsers and dependencies
RUN npx playwright install --with-deps

# Copy project files
COPY . .

# Define volume for reports and screenshots
VOLUME ["/app/playwright-report", "/app/test-results"]

# Run tests in headless mode
CMD ["npm", "test"]