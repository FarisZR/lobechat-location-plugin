# LobeChat Location Plugin

A LobeChat plugin that provides the LLM with a tool to fetch the user's current location coordinates from the browser.

## Features

- **Location Fetching**: Get user's current latitude, longitude, and accuracy
- **Permission Management**: Handle browser location permission requests
- **Real-time Updates**: Display location data in the plugin UI
- **Error Handling**: Graceful handling of permission denials and location errors

## Setup

### Option 1: Using Docker (Recommended)

1. **Quick Start with Makefile**
   ```bash
   make up
   ```
   The plugin will be available at `http://localhost:3400`

2. **Or use Docker Compose directly**
   ```bash
   docker-compose up --build
   ```

3. **Available Make Commands**
   ```bash
   make help        # Show all available commands
   make build       # Build the Docker image
   make up          # Start the plugin
   make down        # Stop the plugin
   make logs        # Show logs
   make test        # Test plugin health
   make test-full   # Open test page in browser
   make clean       # Remove containers and images
   ```

2. **Or build and run manually**
   ```bash
   # Build the Docker image
   docker build -t lobechat-location-plugin .

   # Run the container
   docker run -p 3400:3400 lobechat-location-plugin
   ```

3. **Health Check**
   ```bash
   curl http://localhost:3400/api/test
   ```

### Option 2: Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The plugin will be available at `http://localhost:3400`

### Testing

1. **Test the Plugin**
   - Open `http://localhost:3400/test.html` in your browser to test the plugin functionality
   - This will verify that the API endpoints and geolocation features are working

2. **Health Check**
   - Visit `http://localhost:3400/api/test` to verify the plugin is running

### Integration with LobeChat

1. **Add to LobeChat**
   - Open LobeChat and create a new assistant
   - Go to assistant settings → Plugins
   - Click "Add Custom Plugin"
   - Enter the manifest URL: `http://localhost:3400/manifest-dev.json`
   - Fill in the plugin details and save

2. **Test in LobeChat**
   - In the chat, ask the assistant something like: "What's my current location?" or "Where am I?"
   - The assistant should use the location plugin to get your coordinates
   - You'll be prompted to grant location permission on first use

## Usage

1. **In Chat**: Ask the assistant about your location or request location-based information
2. **Permission**: The first time the location tool is used, you'll be prompted to grant location permission
3. **UI Interaction**: The plugin UI will display your current location and permission status

## API

The plugin exposes a `fetchLocation` tool that can be called by the LLM:

```typescript
{
  "name": "fetchLocation",
  "description": "Fetch the user's current location coordinates from the browser",
  "parameters": {
    "requestPermission": {
      "type": "boolean",
      "default": true,
      "description": "Whether to request location permission if not already granted"
    }
  }
}
```

## Development

- **Frontend**: Built with React and Ant Design
- **Backend**: Next.js API routes with Edge Runtime
- **SDK**: Uses `@lobehub/chat-plugin-sdk` for plugin functionality
- **Docker**: Containerized with multi-stage build for optimal image size
- **Makefile**: Convenient commands for common operations

### Development Commands

```bash
# Local development
npm install
npm run dev

# Docker development
make build
make up-dev  # Shows logs in foreground
make logs     # Show logs in background
make shell    # Open shell in container
```

## Docker Deployment

### Production Deployment

1. **Using Docker Compose**
   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

2. **Using Docker directly**
   ```bash
   docker build -t lobechat-location-plugin .
   docker run -d -p 3400:3400 --name location-plugin lobechat-location-plugin
   ```

3. **Environment Variables**
   You can customize the deployment with environment variables:
   ```bash
   docker run -p 3400:3400 -e NODE_ENV=production lobechat-location-plugin
   ```

### Docker Compose Features

- **Health Checks**: Automatic health monitoring of the plugin
- **Auto-restart**: Container automatically restarts on failure
- **Network Isolation**: Runs in an isolated Docker network
- **Resource Management**: Optimized for production use

### Monitoring

- Health endpoint: `http://localhost:3400/api/test`
- Logs: `docker-compose logs -f`
- Container status: `docker-compose ps`

## Security

- Location data is only accessed when explicitly requested by the user
- No location data is stored or transmitted without user consent
- All location requests go through the browser's native permission system
- Docker container runs with minimal privileges (nextjs user)
- Health checks ensure service availability