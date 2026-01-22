#!/bin/bash

# Automated GitHub Upload Script for Serverless QR Code Generator
# This script will automatically upload your project to GitHub

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
REPO_NAME="serverless-qr-code-generator"

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

echo "🚀 Automated GitHub Upload for Serverless QR Code Generator"
echo "============================================================"

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install Git first."
    exit 1
fi

# Get GitHub username
if [ -z "$1" ]; then
    print_warning "Please provide your GitHub username as an argument"
    echo "Usage: ./upload-to-github.sh YOUR_GITHUB_USERNAME"
    echo ""
    echo "Example: ./upload-to-github.sh azadrana"
    exit 1
fi

GITHUB_USERNAME="$1"

print_status "GitHub Username: $GITHUB_USERNAME"
print_status "Repository Name: $REPO_NAME"

# Check if we're already in a git repository
if [ -d ".git" ]; then
    print_warning "Git repository already exists. Continuing with existing repo..."
else
    print_status "Initializing git repository..."
    git init
fi

# Add all files
print_status "Adding all files to git..."
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    print_warning "No changes to commit"
else
    print_status "Creating initial commit..."
    git commit -m "Initial commit: Serverless QR Code Generator project

Features:
- Serverless QR code generation using AWS Lambda
- Modern responsive web interface
- S3 storage for generated QR codes
- Complete CloudFormation infrastructure
- Automated deployment scripts
- Local testing utilities

Technologies: HTML, CSS, JavaScript, Python, AWS Lambda, S3, API Gateway"
fi

# Check if remote already exists
if git remote get-url origin &> /dev/null; then
    print_warning "Remote 'origin' already exists. Updating..."
    git remote set-url origin "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"
else
    print_status "Adding GitHub remote..."
    git remote add origin "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"
fi

# Create and switch to main branch
print_status "Setting up main branch..."
git branch -M main

# Push to GitHub
print_status "Pushing to GitHub..."
echo ""
print_warning "You will need to authenticate with GitHub when prompted"
print_warning "If the repository doesn't exist, create it first at:"
echo "https://github.com/new"
echo ""

if git push -u origin main; then
    print_success "Successfully uploaded to GitHub! 🎉"
    echo ""
    echo "🌟 Your project is now live at:"
    echo "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "📋 Next Steps:"
    echo "1. Visit your repository on GitHub"
    echo "2. Add topics/tags for better discoverability"
    echo "3. Consider adding a license file"
    echo "4. Star your own repository 😄"
else
    print_error "Failed to push to GitHub"
    echo ""
    echo "📋 Manual Steps:"
    echo "1. Create repository at: https://github.com/new"
    echo "2. Repository name: ${REPO_NAME}"
    echo "3. Make it public"
    echo "4. Don't initialize with README"
    echo "5. Run: git push -u origin main"
fi