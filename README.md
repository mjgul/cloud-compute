# Three-Tier Multi-Cloud Vehicle Application

This project demonstrates a three-tier application (Frontend, Backend, Database) deployed on Kubernetes, simulating a multi-cloud environment.

## Architecture
- **Frontend**: React (Vite) application served via Nginx.
- **Backend**: Python FastAPI application with Prometheus instrumentation.
- **Database**: Configured to connect to an Azure PostgreSQL instance (simulated via connection string).
- **Infrastructure**: Helm Charts managed by ArgoCD.
- **Monitoring**: Prometheus ServiceMonitor and Grafana Dashboard.

## Prerequisites
- Docker
- Kubernetes Cluster (Minikube, Kind, or Cloud Provider)
- Helm
- kubectl

## How to Run

1. **Build Docker Images**
   ```bash
   make build
   ```

2. **Deploy to Kubernetes**
   ```bash
   make deploy
   ```
   *Or if using ArgoCD:*
   ```bash
   make argocd-apply
   ```

3. **Access the Application**
   - Frontend: `http://localhost` (or LoadBalancer IP)
   - Backend API: `http://localhost:8000`

## Monitoring
- **Prometheus**: Scrapes metrics from `http://vehicle-backend:8000/metrics`.
- **Grafana**: Import the `k8s/monitoring/grafana-dashboard.json` file to view the dashboard.

## Configuration
- **Database Connection**: Update the `DB_CONNECTION_STRING` in `k8s/charts/backend/values.yaml` to point to your actual Azure PostgreSQL instance.
