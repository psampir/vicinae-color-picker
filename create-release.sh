#!/bin/bash
# Script to create a release archive

VERSION=${1:-"1.0.0"}
RELEASE_DIR="color-picker"
ARCHIVE_NAME="color-picker-vicinae-v${VERSION}.tar.gz"

echo "Creating release archive: ${ARCHIVE_NAME}"

# Build the extension
npm run build

# Create temporary directory structure
mkdir -p /tmp/${RELEASE_DIR}

# Copy built files from Vicinae extensions directory
cp -r ~/.local/share/vicinae/extensions/color-picker/* /tmp/${RELEASE_DIR}/

# Create tar.gz archive
cd /tmp
tar -czf "${ARCHIVE_NAME}" "${RELEASE_DIR}"

# Move to project directory
mv "${ARCHIVE_NAME}" /home/pawel/Code/Projects/color-picker-vicinae/

# Cleanup
rm -rf /tmp/${RELEASE_DIR}

echo "✅ Release archive created: ${ARCHIVE_NAME}"
echo "Upload this file to GitHub Releases"
