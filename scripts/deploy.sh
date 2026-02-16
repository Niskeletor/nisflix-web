#!/bin/bash

#
# NISFLIX Deployment Script
# Deploy built files to Jellyfin servers
#

set -e

# Configuration
STAGING_SERVER="stilgar@192.168.45.181"
STAGING_PATH="/home/stilgar/jellyfin-stg/customization/"
PROD_SERVER="stilgar@192.168.45.181"
PROD_PATH="/home/stilgar/jellyfin-dev/customization/"

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
DIST_DIR="$PROJECT_ROOT/dist"

echo "🚀 NISFLIX Deployment Script"
echo "Deploying from: $DIST_DIR"

# Check if files exist
if [ ! -f "$DIST_DIR/nisflix-complete.css" ]; then
    echo "❌ Build files not found. Run ./scripts/build.sh first"
    exit 1
fi

# Deploy to staging
echo "📤 Deploying to staging server..."
ssh "$STAGING_SERVER" "mkdir -p '$STAGING_PATH'"
scp "$DIST_DIR/nisflix-complete.css" "$STAGING_SERVER:$STAGING_PATH"
scp "$DIST_DIR/nisflix-complete.js" "$STAGING_SERVER:$STAGING_PATH"

echo "✅ Staging deployment complete"
echo "🌍 Access at: http://192.168.45.181:8097"

# Ask for production deployment
read -p "Deploy to production? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📤 Deploying to production server..."
    ssh "$PROD_SERVER" "mkdir -p '$PROD_PATH'"
    scp "$DIST_DIR/nisflix-complete.css" "$PROD_SERVER:$PROD_PATH"
    scp "$DIST_DIR/nisflix-complete.js" "$PROD_SERVER:$PROD_PATH"

    echo "✅ Production deployment complete"
    echo "🌍 Access at: http://192.168.45.181:8098"
fi

echo "🎉 Deployment finished!"
