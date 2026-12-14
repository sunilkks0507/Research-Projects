/* data/career/questions-cloud-devops.js — collection: questions (Docker, Kubernetes, CI/CD, deployments, cloud, observability) */
window.SITE.questions.push({
  id: 'q-docker-vs-vm',
  confidence: 'medium', checked: '2026-12',
  title: 'What is the difference between a Docker container and a virtual machine?',
  topic: 'devops',
  level: 'easy',
  answer: [
    'A **virtual machine** runs a full guest operating system with its own kernel on virtualised hardware provided by a **hypervisor** (KVM, VMware, Hyper-V). Strong isolation, but each VM uses GBs of disk and memory and takes tens of seconds or more to boot.',
    'A **container** is an isolated process (or group of processes) on the host, sharing the **host’s kernel**. Linux kernel features provide the isolation: **namespaces** (separate views of processes, network, mounts, users) and **cgroups** (limits on CPU and memory). Containers start in about a second, are typically MBs in size, and pack densely on a server.',
    '- Trade-off: containers share a kernel, so isolation is weaker — a kernel exploit can affect all containers. Multi-tenant platforms sometimes run containers inside lightweight VMs (Firecracker, Kata Containers, gVisor sandboxes).\n- Linux containers need a Linux kernel; Docker Desktop on Windows/macOS runs them inside a small Linux VM.\n- In the cloud you often get both: containers on Kubernetes nodes that are themselves VMs.',
    'Main value of Docker: “works on my machine” disappears, because the image packages the app with its exact dependencies and runs the same in dev, CI and production.'
  ],
  followups: ['What are namespaces and cgroups?', 'Can you run a Windows container on a Linux host?', 'Why are containers not a security boundary by default?'],
  tags: ['docker', 'containers', 'virtualisation'],
  related: ['q-docker-image-container', 'q-dockerfile-best-practices'],
  sources: [
    { t: 'Docker documentation', u: 'https://docs.docker.com/', unverified: true, k: 'docs' },
    { t: 'OS-level virtualization — Wikipedia', u: 'https://en.wikipedia.org/wiki/OS-level_virtualization', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-docker-image-container',
  confidence: 'medium', checked: '2026-12',
  title: 'Image vs container, layers, volumes and networking in Docker — explain the basics.',
  topic: 'devops',
  level: 'easy',
  answer: [
    '- An **image** is a read-only template: a stack of filesystem **layers** plus metadata (entrypoint, environment, exposed ports), built from a `Dockerfile`. Each instruction such as `RUN` or `COPY` creates a layer; layers are cached and shared between images.\n- A **container** is a running (or stopped) instance of an image with a thin writable layer on top. Delete the container and that writable layer is gone.\n- A **registry** (Docker Hub, AWS ECR, GitHub Container Registry) stores and distributes images by `name:tag` or immutable digest.',
    '**Data persistence:** containers are disposable, so data must live outside them — **volumes** (managed by Docker), **bind mounts** (a host folder, handy in development), or better, external services (managed databases, object storage).',
    '**Networking:** the default bridge network gives containers private IPs; `-p 8080:80` publishes container port 80 on host port 8080. On a user-defined network (or in Docker Compose), containers reach each other by service name, e.g. the app connects to `db:5432`.',
    'Useful commands: `docker build -t app:1.0 .`, `docker run -d -p 8080:8080 app:1.0`, `docker ps`, `docker logs -f <id>`, `docker exec -it <id> sh`, `docker compose up`.'
  ],
  followups: ['Why should you avoid the `latest` tag in production?', 'Volume vs bind mount?', 'What does docker compose add?'],
  tags: ['docker', 'containers'],
  related: ['q-docker-vs-vm', 'q-dockerfile-best-practices'],
  sources: [
    { t: 'Docker documentation', u: 'https://docs.docker.com/', unverified: true, k: 'docs' },
    { t: 'Docker (software) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Docker_(software)', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-dockerfile-best-practices',
  checked: '2026-12',
  title: 'Your Docker image is 1.5 GB and builds slowly. How do you optimise the Dockerfile?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **Multi-stage builds:** compile in a “builder” stage with the full JDK/Node toolchain, then copy only the artefact (a JAR, a binary, built static files) into a small runtime image. Often shrinks images several-fold.\n- **Small base images:** slim or distroless images, or Alpine (beware musl libc differences for some native libraries).\n- **Order layers for caching:** copy dependency manifests first (`package.json` and lock file, `pom.xml`, `requirements.txt`), install dependencies, *then* copy source. Code changes no longer invalidate the dependency layer.\n- **.dockerignore:** exclude `.git`, `node_modules`, build output, local env files.\n- Combine related `RUN` steps and clean package caches in the same layer (`apt-get install … && rm -rf /var/lib/apt/lists/*`).\n- Install only production dependencies.',
    '**Security:** run as a **non-root** user (`USER app`), never bake secrets into images (they stay in layer history — use build secrets or runtime injection), pin base image versions or digests, and scan images (Trivy, Docker Scout, ECR scanning).',
    'Also add a `HEALTHCHECK` (or Kubernetes probes) and use exec-form `ENTRYPOINT ["java", "-jar", "app.jar"]` so the process receives shutdown signals properly.'
  ],
  followups: ['Why does the order of COPY instructions matter?', 'How do you pass a secret needed during the build?', 'Why use exec form for ENTRYPOINT?'],
  tags: ['docker', 'optimisation', 'security'],
  related: ['q-docker-image-container', 'q-cicd-pipeline'],
  sources: [
    { t: 'Multi-stage builds — Docker documentation', u: 'https://docs.docker.com/build/building/multi-stage/', k: 'docs' },
    { t: 'Docker documentation', u: 'https://docs.docker.com/', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-k8s-architecture',
  checked: '2026-12',
  title: 'Explain the Kubernetes architecture: control plane and worker node components.',
  topic: 'devops',
  level: 'medium',
  answer: [
    '**Kubernetes** is a container orchestrator: you declare the desired state (“run 5 replicas of this image”) and controllers continuously work to make the actual state match it.',
    '**Control plane:**\n- **kube-apiserver:** the front door; every component and `kubectl` talks to it. Validates and stores objects.\n- **etcd:** a consistent, highly available key-value store holding all cluster state.\n- **kube-scheduler:** picks a node for each new pod based on resource requests, affinity, taints/tolerations.\n- **kube-controller-manager:** runs controllers (Deployment/ReplicaSet, Node, Job…) that reconcile desired vs actual state.\n- **cloud-controller-manager:** integrates with the cloud provider (load balancers, node lifecycle).',
    '**Each worker node:**\n- **kubelet:** agent that ensures the pods assigned to the node are running and reports their status.\n- **Container runtime:** containerd or CRI-O (Docker Engine support via dockershim was removed in version 1.24; Docker-built images still run fine).\n- **kube-proxy:** programs networking rules for Services (some network plugins replace it).',
    'Managed services — EKS, GKE, AKS — run the control plane for you; you manage nodes (or not, with serverless node options).'
  ],
  followups: ['What happens step by step when you run kubectl apply on a Deployment?', 'What happens if etcd goes down?', 'What does the scheduler consider when placing a pod?'],
  tags: ['kubernetes'],
  related: ['q-k8s-pod-deployment-service', 'q-k8s-probes'],
  sources: [
    { t: 'Kubernetes Components — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/overview/components/', k: 'docs' }
  ]
}, {
  id: 'q-k8s-pod-deployment-service',
  confidence: 'medium', checked: '2026-12',
  title: 'What are Pods, ReplicaSets, Deployments, Services and Ingress in Kubernetes?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **Pod:** the smallest deployable unit — one or more containers sharing a network namespace (same IP, talk over localhost) and volumes. Pods are ephemeral; when one dies, a new one with a new IP replaces it. Sidecars (log shippers, service-mesh proxies) live in the same pod.\n- **ReplicaSet:** keeps a specified number of identical pod replicas running.\n- **Deployment:** manages ReplicaSets to give **rolling updates** and **rollbacks** (`kubectl rollout undo`). You almost always create Deployments, not bare pods.\n- **Service:** a stable virtual IP and DNS name in front of a changing set of pods selected by **labels**; load-balances across them. Types: **ClusterIP** (internal only, default), **NodePort** (a port on every node), **LoadBalancer** (provisions a cloud load balancer).\n- **Ingress:** HTTP(S) routing rules from outside the cluster to Services by host and path, with TLS termination; needs an ingress controller (e.g. NGINX). The newer **Gateway API** is its successor.',
    'Others to name: **ConfigMap/Secret** (configuration), **StatefulSet** (stable identity and storage), **DaemonSet** (one pod per node — log and monitoring agents), **Job/CronJob** (run-to-completion and scheduled tasks), **Namespace** (logical isolation per team or environment).'
  ],
  followups: ['How does a Service know which pods to send traffic to?', 'ClusterIP vs NodePort vs LoadBalancer?', 'How does a rolling update avoid downtime?'],
  tags: ['kubernetes'],
  related: ['q-k8s-architecture', 'q-k8s-statefulset', 'q-k8s-configmap-secret'],
  sources: [
    { t: 'Pods — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/workloads/pods/', unverified: true, k: 'docs' },
    { t: 'Service — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/services-networking/service/', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-k8s-configmap-secret',
  checked: '2026-12',
  title: 'ConfigMap vs Secret in Kubernetes. Are Secrets actually secure?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **ConfigMap:** non-sensitive configuration (feature flags, URLs, config files) as key-value pairs, injected as environment variables or mounted as files.\n- **Secret:** sensitive data (DB passwords, API keys, TLS certificates). Used the same way.',
    '**Security reality:** Secret values are only **base64-encoded**, which is not encryption. By default they are stored unencrypted in etcd. To make them safer:\n- Enable **encryption at rest** for etcd (managed clouds often integrate with a KMS).\n- Lock down access with **RBAC** — anyone who can read Secrets in a namespace, or create pods there, can obtain them.\n- Never commit Secret manifests to Git in plain form; use an external secret manager (AWS Secrets Manager, HashiCorp Vault, GCP Secret Manager) through the External Secrets Operator or a CSI driver, or encrypt them in Git (Sealed Secrets, SOPS).\n- Prefer mounting as files over environment variables (env vars leak more easily into logs and crash dumps).',
    'Note: pods do not automatically restart when a ConfigMap or Secret changes. Mounted files update after a delay, but env vars do not — roll the Deployment (or use a checksum annotation) to pick up changes.'
  ],
  followups: ['How do you rotate a database password without downtime?', 'How would you keep secrets out of Git in a GitOps setup?'],
  tags: ['kubernetes', 'security', 'configuration'],
  related: ['q-k8s-pod-deployment-service', 'q-sec-encryption-hashing-encoding'],
  sources: [
    { t: 'ConfigMaps — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/configuration/configmap/', unverified: true, k: 'docs' },
    { t: 'Secrets — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/configuration/secret/', k: 'docs' }
  ]
}, {
  id: 'q-k8s-probes',
  confidence: 'medium', checked: '2026-12',
  title: 'Explain liveness, readiness and startup probes. A pod is in CrashLoopBackOff — how do you debug it?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **Readiness probe:** “can this pod receive traffic now?” If it fails, the pod is removed from Service endpoints but **not** restarted — for warm-up, or when a dependency is temporarily down.\n- **Liveness probe:** “is this container stuck?” If it fails repeatedly, the kubelet **restarts** the container — for deadlocks or hung processes. Do not make it check external dependencies, or a database outage will restart every pod.\n- **Startup probe:** for slow-starting apps (big Spring Boot services); liveness and readiness checks wait until it succeeds.',
    '**Debugging CrashLoopBackOff** (the container keeps exiting and Kubernetes backs off before restarting it):\n- `kubectl describe pod <name>` — events, exit code, last state, probe failures. Exit code **137** usually means killed (often **OOMKilled** — memory limit too low); exit code 1 is an application error.\n- `kubectl logs <pod> --previous` — logs from the crashed container.\n- Check config: missing env vars, wrong Secret/ConfigMap names, bad command or entrypoint, wrong image tag.\n- Check probes: a liveness probe that is too aggressive kills slow-starting apps.\n- `kubectl get events --sort-by=.lastTimestamp`; `kubectl exec` or an ephemeral debug container to look inside.',
    'Related states: **ImagePullBackOff** (wrong image name/tag or registry credentials), **Pending** (no node with enough CPU/memory, or an unbound volume).'
  ],
  followups: ['Why should a liveness probe not check the database?', 'What does exit code 137 mean?', 'A pod is stuck in Pending — what do you check?'],
  tags: ['kubernetes', 'debugging'],
  related: ['q-k8s-pod-deployment-service', 'q-k8s-hpa'],
  sources: [
    { t: 'Configure Liveness, Readiness and Startup Probes — Kubernetes documentation', u: 'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/', unverified: true, k: 'docs' },
    { t: 'Pod Lifecycle — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-k8s-hpa',
  confidence: 'medium', checked: '2026-12',
  title: 'How does autoscaling work in Kubernetes? Explain requests, limits and the Horizontal Pod Autoscaler.',
  topic: 'devops',
  level: 'medium',
  answer: [
    '**Requests and limits:** a container’s **request** (e.g. 250m CPU, 512Mi memory) is what the scheduler reserves for it; the **limit** is the maximum. Exceeding a CPU limit causes throttling; exceeding a memory limit gets the container **OOMKilled**. Setting requests correctly is what makes scheduling and autoscaling sensible.',
    '**Horizontal Pod Autoscaler (HPA):** periodically compares a metric with a target and changes the Deployment’s replica count — e.g. keep average CPU utilisation (relative to requests) at 70% with 3–30 replicas. Can also use memory or custom/external metrics (requests per second, Kafka consumer lag) via a metrics adapter; KEDA adds event-driven scaling, including to zero.',
    '- **Vertical Pod Autoscaler (VPA):** recommends or adjusts requests/limits per pod.\n- **Cluster Autoscaler / Karpenter:** adds or removes **nodes** when pods cannot be scheduled or nodes are underused.\n- Scaling takes time (metrics window, image pull, app start-up). For known spikes — a sale at midnight, an IPL match — **pre-scale** in advance rather than relying on reactive autoscaling.',
    'Pitfall: HPA on CPU does little for I/O-bound services; scale on a business metric instead.'
  ],
  followups: ['What happens when a container exceeds its memory limit?', 'How would you autoscale a Kafka consumer?', 'Why pre-scale before a flash sale?'],
  tags: ['kubernetes', 'autoscaling'],
  related: ['q-k8s-probes', 'q-sd-scaling-basics'],
  sources: [
    { t: 'Horizontal Pod Autoscaling — Kubernetes documentation', u: 'https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/', unverified: true, k: 'docs' },
    { t: 'Resource Management for Pods and Containers — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-k8s-statefulset',
  confidence: 'medium', checked: '2026-12',
  title: 'Deployment vs StatefulSet vs DaemonSet — when would you use each?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **Deployment:** for **stateless** apps (web/API servers). Pods are interchangeable, get random names, and can be replaced in any order.\n- **StatefulSet:** for apps needing **stable identity and storage** — databases, Kafka, ZooKeeper, Elasticsearch. Pods get ordinal names (`db-0`, `db-1`), stable DNS names via a headless Service, and each gets its **own PersistentVolumeClaim** that follows it across rescheduling. Pods are created, scaled and updated in order.\n- **DaemonSet:** runs **one pod per node** (or per selected nodes) — log collectors (Fluent Bit), monitoring agents (node exporter), network plugins.',
    'Storage concepts: a **PersistentVolume (PV)** is a piece of storage; a **PersistentVolumeClaim (PVC)** is a pod’s request for storage; a **StorageClass** provisions volumes dynamically (e.g. cloud disks).',
    'Practical opinion: many teams run production databases on managed services (RDS, Cloud SQL) rather than StatefulSets, to offload backups, failover and upgrades — though operators (e.g. for PostgreSQL) make in-cluster databases more manageable.'
  ],
  followups: ['Why does a StatefulSet need a headless Service?', 'What happens to a StatefulSet’s volume when its pod is deleted?', 'Would you run your database in Kubernetes?'],
  tags: ['kubernetes', 'storage'],
  related: ['q-k8s-pod-deployment-service'],
  sources: [
    { t: 'StatefulSets — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/', unverified: true, k: 'docs' },
    { t: 'DaemonSet — Kubernetes documentation', u: 'https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-cicd-pipeline',
  confidence: 'medium', checked: '2026-12',
  title: 'What is CI/CD? Describe a CI/CD pipeline you would build for a microservice.',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **Continuous Integration (CI):** developers merge small changes to the main branch frequently; every push automatically builds and tests the code, so integration problems surface within minutes.\n- **Continuous Delivery:** every change that passes the pipeline is *releasable*; production deployment is a button press.\n- **Continuous Deployment:** every passing change goes to production automatically.',
    '**Example pipeline** (GitHub Actions, GitLab CI or Jenkins):\n- On pull request: lint, unit tests, build, static analysis (SonarQube), dependency and secret scanning; require review and green checks before merge.\n- On merge to main: build the artefact and Docker image tagged with the commit SHA, scan the image, push to the registry.\n- Deploy to dev/staging automatically (Helm, or GitOps with Argo CD/Flux watching a config repo); run integration, contract and smoke tests.\n- Promote to production with a manual approval or automatically, using a **canary** or **blue-green** strategy, watching error rates and latency; automatic rollback on failure.\n- Database migrations (Flyway/Liquibase) run as a controlled, backward-compatible step.',
    'Good practices: build once and promote the same artefact through environments; keep pipelines fast (parallel jobs, caching); store pipeline config in the repo; never hard-code secrets.'
  ],
  followups: ['Continuous delivery vs continuous deployment?', 'How do you handle DB migrations in CI/CD?', 'What is GitOps?'],
  tags: ['ci-cd', 'devops'],
  related: ['q-blue-green-canary', 'q-dockerfile-best-practices', 'q-test-pyramid'],
  sources: [
    { t: 'CI/CD — Wikipedia', u: 'https://en.wikipedia.org/wiki/CI/CD', unverified: true, k: 'wiki' },
    { t: 'Continuous Integration — Martin Fowler', u: 'https://martinfowler.com/articles/continuousIntegration.html', unverified: true, k: 'blog' }
  ]
}, {
  id: 'q-blue-green-canary',
  checked: '2026-12',
  title: 'Explain rolling, blue-green and canary deployments, and feature flags.',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **Rolling update:** replace instances a few at a time (Kubernetes Deployment default). No extra capacity needed; old and new versions run side by side for a while, so they must be compatible.\n- **Blue-green:** run two identical environments. Blue serves live traffic; deploy to green, test it, then switch the router/load balancer to green. **Instant rollback** by switching back. Costs double capacity during the switch; database changes must work for both versions.\n- **Canary:** send a small share of traffic (1%, then 5%, 25%…) to the new version, compare metrics (error rate, latency, business KPIs) with the old one, and continue or roll back — automated by tools like Argo Rollouts or Flagger. Limits the blast radius of a bad release.\n- **Feature flags:** deploy code switched off and enable it at runtime for specific users or percentages (LaunchDarkly, Unleash, homegrown). Separates *deploy* from *release*, enables quick kill switches and A/B tests. Clean up old flags to avoid clutter.',
    'For database changes use **expand-and-contract** migrations: add new columns/tables first (compatible with both versions), migrate data, switch code, and remove old columns only after the old version is gone.'
  ],
  followups: ['How do you handle a database schema change in blue-green?', 'What metrics decide whether a canary is healthy?', 'Canary vs A/B testing?'],
  tags: ['deployment', 'devops'],
  related: ['q-cicd-pipeline', 'q-sre-sli-slo'],
  sources: [
    { t: 'BlueGreenDeployment — Martin Fowler', u: 'https://martinfowler.com/bliki/BlueGreenDeployment.html', k: 'blog' },
    { t: 'CanaryRelease — Martin Fowler', u: 'https://martinfowler.com/bliki/CanaryRelease.html', k: 'blog' }
  ]
}, {
  id: 'q-iac-terraform',
  checked: '2026-12',
  title: 'What is Infrastructure as Code? How does Terraform work and what is its state file?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '**Infrastructure as Code (IaC)** means defining servers, networks, databases and permissions in version-controlled files instead of clicking in a console. Benefits: reviewable changes, reproducible environments (dev mirrors prod), automation and disaster recovery.',
    '**Terraform** uses declarative HCL files describing the desired resources. Workflow: `terraform init` (download providers) → `terraform plan` (show what will be created, changed or destroyed) → `terraform apply`. **Providers** talk to cloud APIs; **modules** package reusable components.',
    '**State file:** Terraform records the real resources it manages and their IDs in state, so it can compute differences. In teams:\n- Store it in a **remote backend** (S3, GCS, Terraform Cloud) with **locking** so two people cannot apply at once.\n- It may contain secrets — encrypt it and restrict access.\n- **Drift** happens when someone changes resources manually; `plan` reveals it.',
    'Alternatives: AWS CloudFormation and CDK, Pulumi (general-purpose languages), and OpenTofu (an open-source fork of Terraform after its 2023 licence change). Configuration-management tools such as Ansible handle software setup on servers.'
  ],
  followups: ['What happens if two engineers run terraform apply at the same time?', 'How do you manage separate dev/staging/prod environments?', 'How do you import existing resources?'],
  tags: ['iac', 'terraform', 'devops'],
  related: ['q-cicd-pipeline', 'q-cloud-service-models'],
  sources: [
    { t: 'Terraform documentation — HashiCorp', u: 'https://developer.hashicorp.com/terraform/docs', unverified: true, k: 'docs' },
    { t: 'State — Terraform documentation', u: 'https://developer.hashicorp.com/terraform/language/state/purpose', k: 'docs' },
    { t: 'Infrastructure as code — Wikipedia', u: 'https://en.wikipedia.org/wiki/Infrastructure_as_code', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-cloud-service-models',
  checked: '2026-12',
  title: 'Explain IaaS, PaaS, SaaS and serverless with examples.',
  topic: 'cloud',
  level: 'easy',
  answer: [
    'The models differ in how much the provider manages versus you.',
    '- **IaaS (Infrastructure as a Service):** virtual machines, networks and disks — you manage the OS, runtime and app. Examples: AWS EC2, Azure VMs, Google Compute Engine.\n- **PaaS (Platform as a Service):** you deploy code; the platform runs it, patches the OS and scales. Examples: Heroku, Google App Engine, AWS Elastic Beanstalk, managed databases like RDS.\n- **SaaS (Software as a Service):** complete applications used over the internet. Examples: Gmail, Salesforce, Zoho, Slack.\n- **Serverless / FaaS:** functions run on events and are billed per invocation and execution time; scale to zero. Examples: AWS Lambda, Azure Functions, Google Cloud Functions/Cloud Run.',
    '**Serverless trade-offs:** no servers to manage and pay-per-use is excellent for spiky or low traffic (webhooks, image thumbnails, scheduled jobs). Downsides: **cold starts**, execution time limits, vendor lock-in, harder local testing, and it can cost more than containers at constant high load.',
    'The **shared responsibility model**: the provider secures the cloud itself; you secure what you put in it (IAM, data, configuration) — the share shifts towards the provider as you move from IaaS to SaaS.'
  ],
  followups: ['What is a cold start and how do you reduce it?', 'When is serverless more expensive than containers?', 'Explain the shared responsibility model.'],
  tags: ['cloud', 'serverless'],
  related: ['q-cloud-regions-ha', 'q-iac-terraform'],
  sources: [
    { t: 'NIST SP 800-145: The NIST Definition of Cloud Computing', u: 'https://csrc.nist.gov/pubs/sp/800/145/final', k: 'gov' },
    { t: 'Serverless computing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Serverless_computing', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-cloud-regions-ha',
  confidence: 'medium', checked: '2026-12',
  title: 'How do you design a highly available application on AWS (regions, availability zones, RTO/RPO)?',
  topic: 'cloud',
  level: 'medium',
  answer: [
    'A **region** is a geographic area (e.g. Mumbai `ap-south-1`, Hyderabad `ap-south-2`); each region has several **Availability Zones (AZs)** — separate data centres with independent power and networking, connected by low-latency links.',
    '**Within one region (the usual baseline):**\n- Spread app instances across at least 2–3 AZs behind a load balancer, in an Auto Scaling group or Kubernetes cluster spanning AZs.\n- Use a Multi-AZ database (synchronous standby with automatic failover) plus read replicas.\n- Keep app servers stateless; store files in S3 (already replicated across AZs).\n- Health checks, auto-healing, and no single points of failure (NAT gateways per AZ, etc.).',
    '**Disaster recovery across regions** is chosen by **RTO** (Recovery Time Objective — how long you can be down) and **RPO** (Recovery Point Objective — how much data you can lose): backup-and-restore (cheapest, hours) → pilot light → warm standby → multi-site active-active (most expensive, near-zero downtime).',
    '- For regulated Indian data (e.g. payments), check the regulator’s data-localisation rules (such as RBI’s) before choosing DR regions; keeping DR within Indian regions is the usual safe choice.\n- Test failover regularly — an untested DR plan is only a hope.\n- Availability maths: two independent 99.9% components in series give about 99.8%; redundancy in parallel raises it.'
  ],
  followups: ['What are RTO and RPO for your current project?', 'Active-active vs active-passive?', 'How do you test disaster recovery?'],
  tags: ['cloud', 'aws', 'high-availability'],
  related: ['q-cloud-service-models', 'q-sre-sli-slo', 'q-db-sharding-replication'],
  sources: [
    { t: 'AWS Global Infrastructure', u: 'https://aws.amazon.com/about-aws/global-infrastructure/', unverified: true, k: 'official' },
    { t: 'Disaster recovery options in the cloud — AWS whitepaper', u: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html', k: 'official' },
    { t: 'AWS Well-Architected Framework', u: 'https://aws.amazon.com/architecture/well-architected/', unverified: true, k: 'official' }
  ]
}, {
  id: 'q-cloud-iam-least-privilege',
  confidence: 'medium', checked: '2026-12',
  title: 'How do you manage access and secrets securely in the cloud (IAM, roles, least privilege)?',
  topic: 'cloud',
  level: 'medium',
  answer: [
    '**IAM (Identity and Access Management)** decides who (users, groups, roles, services) can do what on which resources.',
    '- **Least privilege:** grant only the actions and resources needed — `s3:GetObject` on one bucket, not `s3:*` on everything. Start narrow and widen if required.\n- **Roles, not long-lived keys:** EC2 instance roles, ECS task roles, Kubernetes service accounts mapped to cloud roles (IRSA on EKS, Workload Identity on GKE). Credentials are temporary and rotated automatically.\n- **Never commit access keys** to Git — leaked keys are often found by automated scanners quickly and abused (for example for crypto-mining). Use secret scanning in CI.\n- **Secrets** go in a secret manager (AWS Secrets Manager, Parameter Store, Vault) with rotation; apps fetch them at runtime.\n- MFA for humans, SSO for the organisation, no daily use of the root account.\n- **Audit:** CloudTrail logs of API calls, alerts on unusual activity, regular access reviews.\n- Separate accounts/projects for prod and non-prod to contain mistakes.'
  ],
  followups: ['A developer accidentally pushed AWS keys to a public repo — what do you do?', 'IAM user vs role?', 'How does a pod get cloud permissions without static keys?'],
  tags: ['cloud', 'security', 'iam'],
  related: ['q-k8s-configmap-secret', 'q-sec-owasp-top10'],
  sources: [
    { t: 'AWS Identity and Access Management documentation', u: 'https://docs.aws.amazon.com/iam/', unverified: true, k: 'docs' },
    { t: 'Security best practices in IAM — AWS', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/IAMBestPractices.html', k: 'docs' },
    { t: 'Principle of least privilege — Wikipedia', u: 'https://en.wikipedia.org/wiki/Principle_of_least_privilege', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-observability',
  checked: '2026-12',
  title: 'What is observability? Explain logs, metrics and traces, and how you would monitor a service.',
  topic: 'devops',
  level: 'medium',
  answer: [
    '**Observability** is how well you can understand what is happening inside a system from its outputs — especially for problems you did not predict.',
    '- **Metrics:** numeric time series (request rate, error rate, latency percentiles, CPU, queue depth). Cheap to store, good for dashboards and alerts. Tools: Prometheus + Grafana, CloudWatch, Datadog.\n- **Logs:** timestamped event records. Use **structured** (JSON) logs with a request/trace ID; centralise them (ELK/OpenSearch, Loki, CloudWatch Logs). Never log passwords, OTPs or card numbers.\n- **Traces:** follow one request across services as a tree of spans, showing where time went. Tools: OpenTelemetry for instrumentation, with Jaeger, Tempo or a vendor backend.',
    '**What to monitor:** the **RED** method for services (Rate, Errors, Duration) and **USE** for resources (Utilisation, Saturation, Errors), Google SRE’s **four golden signals** (latency, traffic, errors, saturation), plus business metrics (orders per minute, payment success rate).',
    '**Alerting:** alert on user-visible symptoms tied to SLOs (error rate, p99 latency), not on every CPU spike; every alert should be actionable and link to a runbook. Use percentiles, not averages — an average can hide a terrible p99.'
  ],
  followups: ['Why use p99 latency instead of average?', 'How does distributed tracing propagate context between services?', 'How do you reduce alert fatigue?'],
  tags: ['observability', 'monitoring', 'sre'],
  related: ['q-sre-sli-slo', 'q-linux-debug-high-cpu'],
  sources: [
    { t: 'OpenTelemetry documentation', u: 'https://opentelemetry.io/docs/', k: 'docs' },
    { t: 'Monitoring Distributed Systems — Google SRE Book', u: 'https://sre.google/sre-book/monitoring-distributed-systems/', k: 'book' },
    { t: 'Prometheus overview', u: 'https://prometheus.io/docs/introduction/overview/', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-sre-sli-slo',
  checked: '2026-12',
  title: 'What are SLI, SLO, SLA and error budgets?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '- **SLI (Service Level Indicator):** a measured quantity of service health — e.g. fraction of requests that succeed, or fraction served under 300 ms.\n- **SLO (Service Level Objective):** the internal target for an SLI over a window — e.g. 99.9% of requests succeed over 30 days.\n- **SLA (Service Level Agreement):** a contract with customers, with penalties (service credits) if missed. Usually looser than the internal SLO, so you get warned before breaching it.',
    '**Error budget** = 100% − SLO. At 99.9% over 30 days, you may “spend” about 43 minutes of full downtime (or the equivalent in failed requests). If budget remains, teams can ship faster and take risks; if it is exhausted, freeze risky launches and focus on reliability. It turns the dev-vs-ops argument into a shared, data-driven rule.',
    '**Nines cheat sheet:** 99% ≈ 7.2 hours down per 30 days; 99.9% ≈ 43 minutes; 99.99% ≈ 4.3 minutes. Each extra nine costs a lot more engineering.',
    'Alert on **burn rate** — how fast the budget is being consumed — rather than raw thresholds.'
  ],
  followups: ['How much downtime does 99.95% allow per month?', 'What would you do when the error budget is exhausted?', 'Why should an SLO not be 100%?'],
  tags: ['sre', 'reliability'],
  related: ['q-observability', 'q-blue-green-canary'],
  sources: [
    { t: 'Service Level Objectives — Google SRE Book', u: 'https://sre.google/sre-book/service-level-objectives/', k: 'book' },
    { t: 'Service-level objective — Wikipedia', u: 'https://en.wikipedia.org/wiki/Service-level_objective', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-git-merge-rebase',
  checked: '2026-12',
  title: 'git merge vs git rebase — and how do you undo a bad commit that is already pushed?',
  topic: 'devops',
  level: 'easy',
  answer: [
    '- **Merge** combines branches by creating a merge commit; history is preserved exactly as it happened (non-linear).\n- **Rebase** replays your commits on top of another branch, producing a linear history. It **rewrites commit hashes** — so never rebase commits that others have already pulled (shared branches like main).\n- **Squash merge** turns a feature branch into a single commit on main — tidy history, used by many teams for PRs.',
    'Typical workflow: rebase your *local* feature branch on the latest main to stay current (`git pull --rebase`), then merge via a pull request.',
    '**Undoing:**\n- Not pushed: `git reset --soft HEAD~1` (keep changes staged) or `--hard` (discard — careful).\n- Already pushed to a shared branch: `git revert <sha>` creates a new commit that undoes it, without rewriting history.\n- Lost a commit after a bad reset? `git reflog` shows where HEAD has been, so you can recover it.',
    'Other favourites: `git stash`, `git cherry-pick <sha>` (copy one commit, e.g. a hotfix to a release branch), `git bisect` (binary-search for the commit that introduced a bug).'
  ],
  followups: ['What is git reflog?', 'When would you use cherry-pick?', 'How does git bisect work?'],
  tags: ['git', 'version-control'],
  related: ['q-cicd-pipeline', 'q-binary-search-basics'],
  sources: [
    { t: 'git-rebase documentation', u: 'https://git-scm.com/docs/git-rebase', k: 'docs' },
    { t: 'git-revert documentation', u: 'https://git-scm.com/docs/git-revert', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-linux-debug-high-cpu',
  confidence: 'medium', checked: '2026-12',
  title: 'A production Linux server shows high CPU or the disk is full. Which commands do you use to investigate?',
  topic: 'devops',
  level: 'medium',
  answer: [
    '**High CPU / slowness:**\n- `uptime` / `top` / `htop` — load average and the busiest processes; press `H` in top to see threads.\n- `vmstat 1`, `iostat -x 1`, `mpstat` — CPU vs I/O wait, run queue, disk saturation.\n- `free -h` — memory and swap; `dmesg -T | grep -i oom` — processes killed by the OOM killer.\n- For a Java process: find the hot thread (`top -H -p <pid>`), convert its ID to hex and match it in `jstack <pid>` output; or use async-profiler for flame graphs.\n- `strace -p <pid>` (system calls) or `perf top` for deeper profiling.',
    '**Disk full:**\n- `df -h` (which filesystem), `du -sh /var/log/* | sort -h` (what is big).\n- `df -i` — you can run out of **inodes** with millions of tiny files even when space remains.\n- Deleted-but-still-open log files keep using space: `lsof +L1`; restart or signal the process to release them. Fix long term with log rotation (`logrotate`).',
    '**Network:** `ss -tulpn` (listening ports), `ss -s` (connection counts and states), `curl -v`, `dig`, `traceroute`/`mtr`, `tcpdump` for packets.',
    'Also check `journalctl -u <service>` and recent deploys — and communicate status to the team while you investigate.'
  ],
  followups: ['What does load average mean?', 'Why might df show the disk full when du shows little usage?', 'How do you find which process is using a port?'],
  tags: ['linux', 'debugging', 'sre'],
  related: ['q-observability', 'q-java-memory-leak', 'q-os-fork-zombie'],
  sources: [
    { t: 'Linux man pages online — man7.org', u: 'https://man7.org/linux/man-pages/', unverified: true, k: 'docs' },
    { t: 'ss(8) — Linux manual page', u: 'https://man7.org/linux/man-pages/man8/ss.8.html', unverified: true, k: 'docs' }
  ]
});
