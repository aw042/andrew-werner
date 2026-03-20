# Justfile for website development

# Set up the development environment
setup:
    poetry install --no-interaction
    npm install

# Generate StrictDoc documentation
docs:
    poetry run strictdoc export docs/ --output-dir docs/export

# Compile Mitosis components to Qwik
mitosis:
    npx @builder.io/mitosis-cli build

# Build the project using Bazel
build: mitosis
    bazel build //...

# Run the development server
dev:
    npm run dev

# Clean build artifacts
clean:
    bazel clean
    rm -rf docs/export
