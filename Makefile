# LobeChat Location Plugin Makefile

.PHONY: help build up down logs test clean

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build the Docker image
	docker-compose build

up: ## Start the plugin with Docker Compose
	docker-compose up -d

up-dev: ## Start the plugin in development mode (with logs)
	docker-compose up

down: ## Stop the plugin
	docker-compose down

logs: ## Show plugin logs
	docker-compose logs -f

test: ## Test the plugin health
	curl -f http://localhost:3400/api/test || echo "Plugin is not running"

test-full: ## Open test page in browser (requires xdg-open or similar)
	@echo "Opening test page at http://localhost:3400/test.html"
	@which xdg-open && xdg-open http://localhost:3400/test.html || \
	which open && open http://localhost:3400/test.html || \
	echo "Please open http://localhost:3400/test.html in your browser"

clean: ## Remove Docker containers and images
	docker-compose down --rmi all --volumes --remove-orphans

restart: ## Restart the plugin
	docker-compose restart

status: ## Show container status
	docker-compose ps

shell: ## Open shell in running container
	docker-compose exec lobechat-location-plugin sh