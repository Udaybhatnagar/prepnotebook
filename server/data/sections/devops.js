import { V, search } from '../videos.js';

export default {
  slug: 'devops', name: 'DevOps', code: 'DO', bg: '#E0F2FE', fg: '#075985',
  sub: 'Linux, Docker, CI/CD, Kubernetes, cloud',
  description: 'DevOps is about shipping software quickly and safely. Learn the tools in the order you would use them: Linux → Docker → CI/CD → Kubernetes → cloud → monitoring.',
  tracks: null,
  videos: [V.twsJenkins, V.twsProject, V.twsMonitoring, search('Docker tutorial in Hindi'), search('Kubernetes tutorial in Hindi')],
  topics: [
    {
      slug: 'devops-intro', level: 'Beginner', mins: 6, title: 'What is DevOps and the SDLC',
      summary: 'Culture + automation',
      oneLine: 'DevOps brings development and operations together so code goes from a laptop to production quickly, safely and repeatedly.',
      explain: ['The loop: plan → code → build → test → release → deploy → operate → monitor. Key ideas: automate everything, small frequent releases, infrastructure as code, shared ownership, fast feedback from monitoring.'],
      analogy: 'A restaurant where cooks and waiters work as one team instead of blaming each other.',
      code: null,
      points: ['DORA metrics: deploy frequency, lead time, change failure rate, time to restore', 'Shift-left: test and secure early'],
      mistakes: [],
      qa: [
        ['What is DevOps?', 'A culture and set of practices that combine development and operations, using automation (CI/CD, IaC, monitoring) to deliver software faster and more reliably.'],
        ['Continuous delivery vs continuous deployment?', 'Continuous delivery keeps every change ready to release, with a manual approval to go live. Continuous deployment releases every passing change automatically.'],
      ],
    },
    {
      slug: 'devops-linux', level: 'Beginner', mins: 10, title: 'Linux essentials and shell commands',
      summary: 'Files, permissions, processes, networking',
      oneLine: 'Almost every server runs Linux, so you must move around, read logs, manage processes and fix permissions from the terminal.',
      explain: ['Permissions: read (4), write (2), execute (1) for owner/group/others — chmod 755 = rwxr-xr-x. Processes: ps, top/htop, kill. Logs: tail -f, grep, less, journalctl. Networking: curl, ss/netstat, ping, dig.'],
      analogy: 'The terminal is the steering wheel of a server.',
      code: `ls -la            # list with permissions
chmod 755 deploy.sh
chown app:app /var/www
ps aux | grep node
tail -f /var/log/nginx/error.log
grep -rn "ERROR" ./logs
df -h ; free -m   # disk and memory
ss -tulpn         # which process uses which port`, lang: 'bash',
      points: ['Everything is a file', 'sudo runs as admin — use carefully', 'cron schedules recurring jobs'],
      mistakes: ['chmod 777 to “fix” permissions'],
      qa: [
        ['What does chmod 755 mean?', 'Owner can read, write, execute (7); group and others can read and execute (5).'],
        ['How do you find which process is using port 3000?', 'ss -tulpn | grep 3000 or lsof -i :3000.'],
      ],
    },
    {
      slug: 'devops-docker', level: 'Beginner', mins: 12, title: 'Docker: images, containers and Dockerfile',
      summary: '“Works on my machine” solved',
      oneLine: 'Docker packages an app with everything it needs into an image; a container is a running copy of that image.',
      explain: ['A Dockerfile lists build steps; each step makes a cached layer. Containers share the host OS kernel, so they are lighter and start faster than virtual machines. Volumes keep data after a container is removed; ports map container ports to the host.'],
      analogy: 'An image is a recipe plus all ingredients sealed in a box; a container is the dish cooked from it — identical in every kitchen.',
      code: `# Dockerfile for a Node API
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000
CMD ["node", "src/index.js"]

# docker build -t prep-api .
# docker run -d -p 5000:5000 --env-file .env prep-api`, lang: 'dockerfile',
      points: ['Copy package.json first to reuse the install layer', 'Multi-stage builds make images small', 'Don’t bake secrets into images'],
      mistakes: ['Running as root inside the container', 'Using the latest tag in production'],
      qa: [
        ['Container vs virtual machine?', 'A VM virtualises hardware and runs a full OS — heavy and slow to start. A container shares the host kernel and isolates only the app — light, fast, and portable.'],
        ['Image vs container?', 'An image is a read-only template. A container is a running (or stopped) instance of an image with its own writable layer.'],
        ['CMD vs ENTRYPOINT?', 'ENTRYPOINT sets the main command; CMD gives default arguments (or the default command) that can be overridden at docker run.'],
      ],
    },
    {
      slug: 'devops-compose', level: 'Intermediate', mins: 7, title: 'Docker Compose and networking',
      summary: 'Running multi-container apps',
      oneLine: 'Docker Compose starts several containers (API, database, cache) together from one YAML file.',
      explain: ['Services on the same Compose network can reach each other by service name (db:5432). depends_on controls start order; healthchecks ensure readiness.'],
      analogy: 'One remote that turns on the TV, sound system and set-top box together.',
      code: `services:
  api:
    build: ./server
    ports: ["5000:5000"]
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/prep
    depends_on: [db]
  db:
    image: postgres:16
    environment: { POSTGRES_USER: app, POSTGRES_PASSWORD: secret, POSTGRES_DB: prep }
    volumes: ["pgdata:/var/lib/postgresql/data"]
volumes:
  pgdata: {}`, lang: 'yaml',
      points: ['docker compose up -d / down', 'Named volumes persist data'],
      mistakes: [],
      qa: [
        ['How do containers talk to each other in Compose?', 'Compose creates a shared network where each service is reachable by its service name as the hostname.'],
      ],
    },
    {
      slug: 'devops-cicd', level: 'Intermediate', mins: 10, title: 'CI/CD pipelines (GitHub Actions, Jenkins)',
      summary: 'Automating build, test and deploy',
      oneLine: 'CI runs build and tests on every push; CD automatically ships passing builds to staging or production.',
      explain: ['A pipeline has stages: checkout → install → lint → test → build image → push to registry → deploy. Secrets come from the CI secret store. Deploy strategies: rolling, blue-green, canary — all allow quick rollback.'],
      analogy: 'A car assembly line with quality checks at each station — a faulty part never reaches the showroom.',
      code: `# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm test`, lang: 'yaml',
      points: ['Fail fast: run quick checks first', 'Build once, deploy the same artifact everywhere', 'Jenkins uses a Jenkinsfile (pipeline as code)'],
      mistakes: [],
      qa: [
        ['Blue-green vs canary deployment?', 'Blue-green runs two identical environments and switches all traffic at once (easy rollback). Canary sends a small % of traffic to the new version first and increases it if metrics look good.'],
        ['What is CI?', 'Continuous Integration: developers merge small changes often, and every change is automatically built and tested so problems are caught early.'],
      ],
    },
    {
      slug: 'devops-kubernetes', level: 'Intermediate', mins: 14, title: 'Kubernetes: pods, deployments, services',
      summary: 'Running containers at scale',
      oneLine: 'Kubernetes (K8s) runs and manages containers across many machines — restarting failed ones, scaling them, and routing traffic.',
      explain: ['Pod: smallest unit, one or more containers. Deployment: keeps N replicas of a pod running and does rolling updates. Service: stable address and load balancing for pods (ClusterIP, NodePort, LoadBalancer). Ingress: HTTP routing from outside. ConfigMap/Secret: configuration. Control plane (API server, scheduler, etcd) manages worker nodes (kubelet).'],
      analogy: 'An airport control tower that decides which plane (container) lands on which runway (node) and replaces any that break down.',
      code: `apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 3
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: myrepo/prep-api:1.4.0
          ports: [{ containerPort: 5000 }]
          readinessProbe: { httpGet: { path: /api/health, port: 5000 } }`, lang: 'yaml',
      points: ['Desired state: you declare, K8s reconciles', 'HPA scales pods by CPU/memory', 'Liveness vs readiness probes'],
      mistakes: [],
      qa: [
        ['Pod vs Deployment vs Service?', 'A Pod runs containers. A Deployment manages a set of identical pods (replicas, rolling updates). A Service gives those pods one stable network address and load-balances between them.'],
        ['Liveness vs readiness probe?', 'Liveness checks if the app is alive — if it fails, K8s restarts the container. Readiness checks if it can serve traffic — if it fails, the pod is removed from the Service until ready.'],
      ],
    },
    {
      slug: 'devops-cloud', level: 'Intermediate', mins: 9, title: 'Cloud basics: IaaS, PaaS, SaaS and core AWS services',
      summary: 'Renting infrastructure',
      oneLine: 'Cloud lets you rent servers, storage and databases on demand and pay for what you use.',
      explain: ['IaaS (EC2 — you manage the OS), PaaS (Elastic Beanstalk/Render — you just push code), SaaS (Gmail — you just use it). Core AWS: EC2 (VMs), S3 (object storage), RDS (managed SQL), Lambda (serverless functions), VPC (private network), IAM (permissions), CloudFront (CDN).'],
      analogy: 'IaaS = renting an empty flat, PaaS = a furnished flat, SaaS = a hotel room.',
      code: null,
      points: ['Regions and availability zones for resilience', 'Least-privilege IAM policies', 'Serverless: no servers to manage, pay per request'],
      mistakes: [],
      qa: [
        ['IaaS vs PaaS vs SaaS?', 'IaaS gives raw infrastructure you manage (EC2). PaaS runs your code without managing servers (Heroku, Render). SaaS is a finished product you use (Gmail, Slack).'],
        ['What is serverless?', 'Running code without managing servers — the cloud runs functions on demand, scales automatically, and bills per execution (AWS Lambda).'],
      ],
    },
    {
      slug: 'devops-iac', level: 'Advanced', mins: 8, title: 'Infrastructure as Code: Terraform and Ansible',
      summary: 'Servers defined in files',
      oneLine: 'Infrastructure as Code describes servers, networks and databases in files, so environments can be created, reviewed and repeated like code.',
      explain: ['Terraform (declarative): describe the desired resources, run plan to preview, apply to create; state file tracks what exists. Ansible: configure servers (install packages, copy files) using YAML playbooks over SSH, agentless.'],
      analogy: 'A building blueprint you can reuse to build identical houses anywhere.',
      code: `resource "aws_s3_bucket" "assets" {
  bucket = "prepnotebook-assets"
}
# terraform init → terraform plan → terraform apply`, lang: 'hcl',
      points: ['Store Terraform state remotely with locking', 'Review plan output in pull requests'],
      mistakes: [],
      qa: [
        ['Terraform vs Ansible?', 'Terraform provisions infrastructure (create servers, networks) declaratively and tracks state. Ansible configures existing servers (install, update) with playbooks. They are often used together.'],
      ],
    },
    {
      slug: 'devops-monitoring', level: 'Advanced', mins: 8, title: 'Monitoring, logging and alerting',
      summary: 'Prometheus, Grafana, logs, SLOs',
      oneLine: 'Monitoring tells you something is wrong; logs and traces tell you why.',
      explain: ['Three pillars of observability: metrics (numbers over time — Prometheus), logs (events — ELK/Loki), traces (a request’s path across services — Jaeger/OpenTelemetry). Grafana draws dashboards. Alert on symptoms users feel (error rate, latency) against SLOs.'],
      analogy: 'A car dashboard (metrics), a trip diary (logs), and GPS route history (traces).',
      code: null,
      points: ['Golden signals: latency, traffic, errors, saturation', 'SLI = measured value, SLO = target, SLA = promise with penalties'],
      mistakes: ['Alerting on everything — people start ignoring alerts'],
      qa: [
        ['What are the golden signals?', 'Latency, traffic, errors and saturation — the four metrics that best show whether a service is healthy.'],
        ['SLI vs SLO vs SLA?', 'SLI is the measured indicator (99.95% successful requests). SLO is the internal target (99.9%). SLA is the contract with customers, with penalties if missed.'],
      ],
    },
    {
      slug: 'devops-nginx', level: 'Intermediate', mins: 7, title: 'Nginx and reverse proxies',
      summary: 'Serving and routing web traffic',
      oneLine: 'Nginx is a fast web server often used as a reverse proxy: it receives requests and forwards them to your app servers.',
      explain: ['It serves static files, terminates HTTPS, load-balances between app instances, compresses responses and caches. Forward proxy hides clients; reverse proxy hides servers.'],
      analogy: 'A hotel reception that takes every guest request and forwards it to the right department.',
      code: `server {
  listen 80;
  server_name prep.example.com;
  location /api/ { proxy_pass http://localhost:5000; }
  location / { root /var/www/client; try_files $uri /index.html; }
}`, lang: 'nginx',
      points: ['try_files … /index.html is needed for single-page apps', 'Let’s Encrypt for free TLS certificates'],
      mistakes: [],
      qa: [
        ['Forward proxy vs reverse proxy?', 'A forward proxy sits in front of clients and talks to the internet for them (corporate proxy, VPN). A reverse proxy sits in front of servers and receives requests for them (Nginx, load balancers).'],
      ],
    },
  ],
};
