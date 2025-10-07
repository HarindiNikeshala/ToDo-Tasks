# Quick Setup Guide

## For Someone Downloading from GitHub

### What You Need on Your Computer:

1. **Docker Desktop** - [Download](https://www.docker.com/products/docker-desktop/)

   - Windows: Docker Desktop for Windows
   - Mac: Docker Desktop for Mac
   - Linux: Docker Engine + Docker Compose

2. **Git** - [Download](https://git-scm.com/)

**That's ALL! Docker handles Node.js, npm, MySQL, and everything else automatically.**

---

### Step-by-Step Setup (Takes 5 minutes):

#### 1. Clone the Project

```bash
git clone <repository-url>
cd ToDo
```

#### 2. Start Everything

```bash
docker-compose up --build
```

Wait 2-3 minutes for first-time setup (downloads images and installs dependencies)

#### 3. Open Your Browser

- Frontend: **http://localhost:3000**
- Backend API: **http://localhost:3001**

**That's it! ✅ Your app is running!**

---

### Daily Use Commands:

**Start (in background):**

```bash
docker-compose up -d
```

**Stop:**

```bash
docker-compose down
```

**View logs:**

```bash
docker-compose logs -f
```

**Fresh restart:**

```bash
docker-compose down -v && docker-compose up --build
```

---

### Troubleshooting:

**Port already in use?**

- Stop other applications using ports 3000, 3001, or 3307
- OR change ports in `docker-compose.yml`

**Something not working?**

```bash
docker-compose down -v       # Clean everything
docker-compose up --build    # Start fresh
```

---

### Changing Database Password/Name:

Edit these 3 files with matching values:

1. `docker-compose.yml` (lines 9-10 and 30-33)
2. `mysql-init/init.sql` (line 1)
3. `Server/src/config/database.ts` (lines 5-7, optional)

Then run:

```bash
docker-compose down -v && docker-compose up --build
```

---

## System Requirements:

- **OS**: Windows 10/11, macOS, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: ~2GB for Docker images
- **Docker Desktop**: Latest version

---

## What Gets Installed Automatically:

- ✅ Node.js 18
- ✅ MySQL 8.0
- ✅ All npm packages (frontend & backend)
- ✅ All dependencies

**You don't need to install any of these manually!**
