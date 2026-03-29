# Initialize and add git ignore
git init
git add .gitignore
git commit -m "Initial commit: Repository setup and ignore rules"

# Commit 1: Frontend Base Structure
git add client/package.json client/package-lock.json client/vite.config.ts client/index.html client/tsconfig*.json
git commit -m "feat(client): initialize React Vite project configuration"

# Commit 2: Frontend Components and UI
git add client/src/app/components client/src/lib client/public
git commit -m "feat(client): implement Shadcn UI components and base layout"

# Commit 3: Frontend Pages
git add client/src/app/pages client/src/app/routes.tsx client/src/main.tsx client/src/App.tsx
git commit -m "feat(client): build admin, manager, and employee dashboard pages"

# Commit 4: Backend Setup
git add server/package.json server/package-lock.json server/config server/models
git commit -m "feat(server): setup Express backend and Mongoose database schemas"

# Commit 5: API Endpoints
git add server/controllers server/routes server/middleware
git commit -m "feat(server): implement REST API controllers and JWT auth middleware"

# Commit 6: Socket Integration and Finalization
git add client/src/app/context server/server.js
git commit -m "feat: integrate Socket.IO for real-time dashboard analytics"

# Commit 7: Catch any remaining files
git add .
git commit -m "chore: formatting pass and final system integration"

# Push to remote
git branch -M main
git remote add origin https://github.com/ParthKing-123/Reimbursement_system.git
git push -u origin main
