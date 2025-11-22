.PHONY: build deploy clean

build:
	@echo "Building Backend..."
	docker build -t vehicle-backend:latest ./backend
	@echo "Building Frontend..."
	docker build -t vehicle-frontend:latest ./frontend

deploy:
	@echo "Deploying with Helm..."
	helm upgrade --install vehicle-backend ./k8s/charts/backend
	helm upgrade --install vehicle-frontend ./k8s/charts/frontend

argocd-apply:
	@echo "Applying ArgoCD Manifests..."
	kubectl apply -f k8s/argocd/application.yaml

monitoring:
	@echo "Applying Monitoring Configs..."
	kubectl apply -f k8s/monitoring/servicemonitor.yaml
	# Note: Grafana dashboard usually needs to be imported via UI or ConfigMap sidecar

clean:
	helm uninstall vehicle-backend
	helm uninstall vehicle-frontend
