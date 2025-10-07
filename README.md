# ToDo Application


### Setup Instructions (For Fresh Download)

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd ToDo
   ```

2. **Start all services with Docker Compose:**

   ```bash
   docker-compose up --build
   ```

   

3. **Access the application:**
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:3001
   - **MySQL Database**: localhost:3307 (external port)

### Common Commands

**Start the application:**

```bash
docker-compose up --build -d    # Start in background (detached mode)
```

**Stop the application:**

```bash
docker-compose down             # Stop all services
```

**Fresh restart (clears database):**

```bash
docker-compose down -v          # Stop and remove all data
docker-compose up --build       # Start fresh
```

**View logs:**

```bash
docker-compose logs -f          # View live logs
docker-compose logs backend     # View backend logs only
docker-compose logs frontend    # View frontend logs only
```

**Check running containers:**

```bash
docker-compose ps
```

## 📁 Project Structure

```
ToDo/
├── Client/              # React frontend
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── Server/              # Node.js backend
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── mysql-init/          # MySQL initialization scripts
│   └── init.sql
└── docker-compose.yml   # Docker orchestration
```



## 🧪 Testing

**Backend tests:**

```bash
cd Server
npm test
```

## 📝 API Endpoints

- `GET /api/task` - Get all tasks
- `POST /api/task/create` - Create a new task
- `PUT /api/task/update/:id` - Update task completion status

## 🐳 Docker Services

- **db**: MySQL 8.0 database
- **backend**: Node.js/Express API server
- **frontend**: React application

All services are networked together and start automatically in the correct order.
