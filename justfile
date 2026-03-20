# Justfile for website development

# Set up the development environment
setup:
    npm install

# Run the development server
dev:
    npm run dev

# Build the project
build:
    npm run build

# Clean build artifacts
clean:
    rm -rf dist
