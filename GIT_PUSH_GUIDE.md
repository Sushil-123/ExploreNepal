# Guide to Push ExploreNepal to GitHub

## Prerequisites
- Git must be installed on your system
- You must be logged into your GitHub account

## Steps to Push Your Project

### 1. Open Command Prompt/Terminal in your project folder
Navigate to: d:\Sushil Khadka

### 2. Initialize Git Repository (if not already initialized)
```bash
git init
```

### 3. Add Remote Repository
```bash
git remote add origin https://github.com/Sushil-123/ExploreNepal.git
```

### 4. Create .gitignore file (Optional but recommended)
Create a file named `.gitignore` in the root directory with:
```
# OS files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/

# Temporary files
*.tmp
*.log
```

### 5. Add All Files to Staging
```bash
git add .
```

### 6. Commit Your Changes
```bash
git commit -m "Initial commit: Complete ExploreNepal website with responsive design"
```

### 7. Push to GitHub
```bash
git push -u origin main
```

If the default branch is 'master' instead of 'main', use:
```bash
git push -u origin master
```

## If Repository Already Exists on GitHub

If you get an error saying the repository already has content, you can:

### Option 1: Force Push (WARNING: This will overwrite remote content)
```bash
git push -u origin main --force
```

### Option 2: Pull First, Then Push
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

## Verify Upload
After pushing, visit: https://github.com/Sushil-123/ExploreNepal
to verify all files are uploaded correctly.

## Common Issues and Solutions

### Issue: "fatal: remote origin already exists"
Solution:
```bash
git remote remove origin
git remote add origin https://github.com/Sushil-123/ExploreNepal.git
```

### Issue: Authentication Required
Solution: You may need to use a Personal Access Token instead of password
1. Go to GitHub Settings > Developer Settings > Personal Access Tokens
2. Generate a new token
3. Use the token as your password when prompted

### Issue: Branch name mismatch
Solution: Rename your branch
```bash
git branch -M main
```

## Additional Commands

### Check Git Status
```bash
git status
```

### View Remote URL
```bash
git remote -v
```

### View Commit History
```bash
git log --oneline
```

---
Created: 2025
Project: ExploreNepal - A website showcasing Nepal's history, culture, and pride
