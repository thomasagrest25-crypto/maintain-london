#!/bin/bash
cd "$(dirname "$0")"
echo "======================================"
echo " Business Profile London — Git Push"
echo "======================================"

# Remove any broken .git directory
if [ -d .git ]; then
  echo "Removing old .git..."
  rm -rf .git
fi

# Fresh git init on main branch
git init -b main

# Stage all files (node_modules/dist excluded via .gitignore)
git add .

# Commit
git commit -m "Initial commit — Business Profile London React app"

# Set remote with token embedded for auth
git remote add origin https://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@github.com/thomasagrest25-crypto/maintain-london-react.git

# Push
echo ""
echo "Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Successfully pushed to GitHub!"
  echo "   https://github.com/thomasagrest25-crypto/maintain-london-react"
else
  echo ""
  echo "❌ Push failed."
fi

# Clean up — remove token from remote URL after push
git remote set-url origin https://github.com/thomasagrest25-crypto/maintain-london-react.git

echo ""
echo "Press any key to close."
read -n 1
