# Jenkins + AKS Setup TODO

## Overview
Build 3 Docker images (digital-platform, shipments, warehouse) via Jenkins, push to Azure Container Registry (ACR), and deploy to Azure Kubernetes Service (AKS).

> **Practicing for free?** Skip to the [Local Practice Setup](#local-practice-setup-free) section at the bottom.

---

## Cost Summary

| Resource | Cost |
|----------|------|
| AKS Cluster (2 nodes) | ~$140–200/month |
| Azure Container Registry (Basic) | ~$5/month |
| Load Balancer | ~$18/month |
| Storage / Networking | ~$5–15/month |
| **Estimated Total** | **~$170–240/month** |

**Ways to reduce cost:**
- Use **Azure Free Account** — $200 credit for 30 days
- **Stop the cluster** when not in use: `az aks stop --name supplychain-aks --resource-group supplychain-rg`
- Use **Spot nodes** — up to 80% cheaper

---

## Azure Terms (Quick Reference)

| Term | What it is |
|------|-----------|
| **Resource Group** | A folder that holds all your Azure resources together |
| **ACR** | Private storage for your Docker images (like Docker Hub but private) |
| **AKS** | Managed Kubernetes cluster — runs and manages your containers |
| **Kestrel** | Built-in .NET web server that runs inside the Docker container |
| **Kubernetes (k8s)** | System that manages containers — restarts crashes, scales up/down |
| **kubectl** | Command line tool to talk to Kubernetes |
| **Deployment** | Tells Kubernetes "keep X copies of this container running" |
| **Service** | A stable internal address/URL for your containers |
| **Ingress** | Traffic router — directs external requests to the right service |
| **Namespace** | A logical partition inside Kubernetes to group related apps |

```
Azure
 └── Resource Group (folder)
      ├── ACR (stores Docker images)
      └── AKS (runs Docker images)
           └── Kubernetes Cluster
                └── Namespace: supplychain
                     ├── Deployment: digital-platform
                     ├── Deployment: shipments
                     ├── Deployment: warehouse
                     ├── Service: exposes each deployment internally
                     └── Ingress: exposes everything to the internet
```

---

## 1. Azure Prerequisites

- [ ] Create an **Azure Resource Group**
  ```bash
  az group create --name supplychain-rg --location eastus
  ```

- [ ] Create an **Azure Container Registry (ACR)**
  ```bash
  az acr create --resource-group supplychain-rg --name supplychainacr --sku Basic
  ```

- [ ] Create an **AKS Cluster**
  ```bash
  az aks create --resource-group supplychain-rg --name supplychain-aks \
    --node-count 2 --generate-ssh-keys \
    --attach-acr supplychainacr
  ```

- [ ] Get AKS credentials locally
  ```bash
  az aks get-credentials --resource-group supplychain-rg --name supplychain-aks
  ```

---

## 2. Jenkins Setup

- [ ] Install Jenkins (or use existing instance)
- [ ] Install required Jenkins plugins:
  - **Docker Pipeline** — `docker.build()`, `docker.withRegistry()`
  - **Kubernetes CLI** (`kubectl`) — for AKS deployments
  - **Azure Credentials** — for ACR/AKS auth
  - **Git** — source checkout
  - **Pipeline** — declarative pipeline support

- [ ] Install tools on Jenkins agent:
  - `docker` CLI
  - `kubectl` CLI
  - `az` CLI (Azure CLI)
  - `Node.js 20` (or use Docker-in-Docker)

---

## 3. Jenkins Credentials to Configure

Go to **Jenkins → Manage Jenkins → Credentials** and add:

| ID | Type | Value |
|----|------|-------|
| `acr-credentials` | Username/Password | ACR username + password (from `az acr credential show`) |
| `acr-service-principal` | Azure Service Principal | For `az` CLI login in pipeline |
| `aks-kubeconfig` | Secret File | kubeconfig file from `az aks get-credentials` |

- [ ] Add `acr-credentials` (Docker registry login)
- [ ] Add `acr-service-principal` (Azure CLI login for AKS deploy step)
- [ ] Add `aks-kubeconfig` (kubectl access to AKS cluster)

---

## 4. Kubernetes Manifests (create in `k8s/` folder)

These files need to be created before the Jenkins pipeline can deploy:

- [ ] `k8s/digital-platform.deployment.yaml` — Deployment + Service for host app
- [ ] `k8s/shipments.deployment.yaml` — Deployment + Service for shipments MFE
- [ ] `k8s/warehouse.deployment.yaml` — Deployment + Service for warehouse MFE
- [ ] `k8s/ingress.yaml` — Ingress to route external traffic to the 3 services

Each deployment should:
- Pull image from ACR (`supplychainacr.azurecr.io/<app>:<tag>`)
- Set `imagePullPolicy: Always`
- Define resource requests/limits
- Use a `LoadBalancer` or `ClusterIP` service type

---

## 5. ACR Image Names

The Jenkinsfile will build and push these images:

| App | ACR Image |
|-----|-----------|
| digital-platform | `supplychainacr.azurecr.io/digital-platform:<tag>` |
| shipments | `supplychainacr.azurecr.io/shipments:<tag>` |
| warehouse | `supplychainacr.azurecr.io/warehouse:<tag>` |

`<tag>` = Jenkins `BUILD_NUMBER` (e.g., `42`)

---

## 6. Environment Variables / Build Args

When building the `digital-platform` image, the remote MFE URLs must be passed as build args so Module Federation points to the correct AKS service URLs:

- [ ] Determine the public URLs for shipments and warehouse services in AKS
- [ ] Set these in the Jenkinsfile as:
  ```groovy
  SHIPMENTS_REMOTE_URL = 'https://shipments.your-domain.com'
  WAREHOUSE_REMOTE_URL = 'https://warehouse.your-domain.com'
  ```

---

## 7. Jenkinsfile

- [ ] Create `Jenkinsfile` at the root of this repo (already created — see file)
- [ ] Configure a Jenkins Pipeline job pointing to this repo
- [ ] Set the pipeline to trigger on:
  - Push to `main` branch
  - Or manually via **Build Now**

---

## 8. AKS Namespace Setup

- [ ] Create a namespace for the apps:
  ```bash
  kubectl create namespace supplychain
  ```

- [ ] Create ACR image pull secret in the namespace:
  ```bash
  kubectl create secret docker-registry acr-secret \
    --docker-server=supplychainacr.azurecr.io \
    --docker-username=<acr-username> \
    --docker-password=<acr-password> \
    --namespace=supplychain
  ```

---

## 9. Domain Setup

### Option A — You already own a domain
1. Deploy apps to AKS and get the Ingress external IP:
   ```bash
   kubectl get ingress -n supplychain
   ```
2. Go to your domain registrar (GoDaddy, Namecheap, etc.)
3. Add a **DNS A Record**:
   ```
   Type:  A
   Name:  @  (or subdomain e.g. "app")
   Value: <external-ip-from-step-1>
   TTL:   3600
   ```
4. Wait 5–30 mins for DNS to propagate

### Option B — Buy a domain (~$8–12/year)
Recommended registrar: **Cloudflare** — cheapest + free SSL + free DNS management

### Add Free SSL (HTTPS) with cert-manager
- [ ] Install cert-manager in the cluster:
  ```bash
  kubectl apply -f https://github.com/cert-manager/cert-manager/releases/latest/download/cert-manager.yaml
  ```
- [ ] cert-manager automatically gets a **free Let's Encrypt SSL certificate**
- [ ] App will be available at `https://yourdomain.com`

### How it all connects
```
User types: https://supplychain.com
        ↓
   DNS A Record → resolves to AKS Ingress External IP
        ↓
   AKS Ingress → routes to the right Kubernetes Service
        ↓
   Kubernetes Service → forwards to the container
        ↓
   Kestrel (.NET) → serves the Angular app
```

---

## 10. Post-Setup Verification

- [ ] Trigger Jenkins pipeline manually — confirm all 3 images build and push to ACR
- [ ] Confirm pods are running: `kubectl get pods -n supplychain`
- [ ] Confirm services are reachable: `kubectl get svc -n supplychain`
- [ ] Open domain/IP in browser — shipments and warehouse MFEs should load via Module Federation

---

## Quick Reference

```bash
# View ACR images
az acr repository list --name supplychainacr

# Check AKS pods
kubectl get pods -n supplychain

# Check AKS services / external IPs
kubectl get svc -n supplychain

# Force re-deploy after new image push
kubectl rollout restart deployment/digital-platform -n supplychain
kubectl rollout restart deployment/shipments -n supplychain
kubectl rollout restart deployment/warehouse -n supplychain

# Stop AKS cluster (to save cost)
az aks stop --name supplychain-aks --resource-group supplychain-rg

# Start AKS cluster again
az aks start --name supplychain-aks --resource-group supplychain-rg
```

---

## Local Practice Setup (Free)

Practice the **entire flow for free** without any Azure account.

### 1. Enable Kubernetes in Docker Desktop
Docker Desktop → Settings → Kubernetes → Enable Kubernetes

### 2. Run a local Docker registry
```bash
docker run -d -p 5005:5000 --name registry registry:2
```

### 3. Run Jenkins locally
```bash
docker run -p 8080:8080 jenkins/jenkins:lts
```

### 4. Build and push images to local registry
```bash
docker build -f Dockerfile.digital-platform -t localhost:5005/digital-platform:1 .
docker build -f Dockerfile.shipments        -t localhost:5005/shipments:1 .
docker build -f Dockerfile.warehouse        -t localhost:5005/warehouse:1 .

docker push localhost:5005/digital-platform:1
docker push localhost:5005/shipments:1
docker push localhost:5005/warehouse:1
```

### 5. Deploy to local Kubernetes
```bash
kubectl apply -f k8s/
kubectl get pods
```

### 6. Fake a domain (no purchase needed)
Edit `/etc/hosts`:
```
127.0.0.1   supplychain.local
127.0.0.1   shipments.supplychain.local
127.0.0.1   warehouse.supplychain.local
```
Access at `http://supplychain.local` — works only on your machine, completely free.

> Everything above maps 1:1 to the real Azure setup — the only difference is local URLs instead of Azure URLs.
