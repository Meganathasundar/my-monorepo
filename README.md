# my-monorepo

Nx monorepo with a React UI and two microservices (Java Spring Boot, Go).

## Prerequisites

- **Node.js** 18+ (for Nx, React, and tooling)
- **Java JDK 17+** and **Maven** (for microservice1)
- **Go 1.23+** (for microservice2)

## Install dependent software

### Windows (PowerShell or Command Prompt)

**Option A – winget (Node, Java, Go) + Maven separately**

Maven is not available in winget. Install the rest with winget, then install Maven via Chocolatey or manually:

```powershell
winget install OpenJS.NodeJS.LTS
winget install EclipseAdoptium.Temurin.17.JDK
winget install GoLang.Go
```

Then install Maven using one of these:

- **Chocolatey** (if you have it): `choco install maven`
- **Manual:** Download from [Apache Maven](https://maven.apache.org/download.cgi) (Binary zip), unzip to e.g. `C:\Program Files\Apache\maven`, then add its `bin` folder to your PATH (e.g. `C:\Program Files\Apache\maven\bin`).

**Option B – Chocolatey (all in one):**

```powershell
choco install nodejs-lts
choco install temurin17
choco install maven
choco install golang
```

**After installing:** close and reopen your terminal (or restart) so `node`, `npm`, `java`, `mvn`, and `go` are on your PATH.

**Verify installations:**

```powershell
node --version
npm --version
java -version
mvn -version
go version
```

### macOS

```bash
brew install node
brew install openjdk@17
brew install maven
brew install go
```

### Linux (Debian/Ubuntu)

```bash
sudo apt update
sudo apt install -y nodejs npm openjdk-17-jdk maven golang-go
```

---

## Setup (once dependencies are installed)

```bash
cd my-monorepo
npm install
```

No other setup required.

---

## Run the application

**Start UI + both microservices in parallel:**

```bash
cd my-monorepo
npm run dev
```

Then open in your browser:

- **UI:** http://localhost:3000  
- **Java API:** http://localhost:8081/api/service1/health  
- **Go API:** http://localhost:8082/health  

**Run a single app:**

```bash
nx serve ui
nx serve microservice1
nx serve microservice2
```

**Build everything (optional):**

```bash
nx run-many --target=build --all
```

## Build

Build all projects:

```bash
nx run-many --target=build --all
```

Or only specific ones:

```bash
nx build ui
nx build microservice1
nx build microservice2
```

## Project layout

```
my-monorepo/
├── apps/
│   ├── ui/                    # React (Vite) frontend
│   │   ├── src/
│   │   │   ├── app/App.tsx     # Fetches health from both services
│   │   │   ├── main.tsx
│   │   │   └── styles.css
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── project.json       # Nx targets: serve (port 3000), build
│   │   └── Dockerfile
│   ├── microservice1/          # Java Spring Boot (port 8081)
│   │   ├── src/main/java/.../controller/Service1Controller.java  # /api/service1/health
│   │   ├── pom.xml
│   │   ├── project.json
│   │   └── Dockerfile
│   └── microservice2/         # Go (port 8082)
│       ├── main.go             # /health → "OK"
│       ├── go.mod
│       ├── project.json
│       └── Dockerfile
├── libs/
│   └── shared/
│       └── types/             # Shared TypeScript types (HealthResponse)
│           └── src/index.ts
├── nx.json                     # Nx config, targetDefaults
├── tsconfig.base.json          # Paths: @my-monorepo/shared-types
├── package.json                # Scripts: dev, serve-all, build
├── docker-compose.yml
└── README.md
```

- **ui** – React (Vite); shows health from both services on load (ports 8081, 8082).
- **microservice1** – Java Spring Boot; `/api/service1/health` → `{"status":"ok"}`.
- **microservice2** – Go; `/health` → `OK`.
- **libs/shared/types** – Shared TypeScript types (e.g. `HealthResponse`).

## Docker (optional)

Run all services with Docker Compose:

```bash
docker-compose up --build
```

UI: http://localhost:3000  
Microservice1: http://localhost:8081  
Microservice2: http://localhost:8082  

## Scripts

| Script       | Description                                      |
|-------------|--------------------------------------------------|
| `npm run dev`       | Serve ui, microservice1, microservice2 in parallel |
| `npm run serve-all` | Same as `dev`                                    |
| `npm run build`     | Build all projects                               |
| `npm run test`      | Run tests for all projects                       |

## Verify

After `npm install`, from the repo root:

```bash
nx run-many --target=build --all
npm run dev
```

Then open http://localhost:3000; the page fetches health from both microservices and shows their status.
