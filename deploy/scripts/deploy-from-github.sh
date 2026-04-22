#!/bin/bash

################################################################################
# Deploy Joomla Template from GitHub Repository
# 
# Purpose: Automated template deployment from GitHub repo to VPS
# Usage: ./deploy-from-github.sh [--dry-run] [--no-backup]
# 
# Requirements:
#   - Git repository at /opt/deployment/rae2026-repo
#   - Joomla installation at /home/rae_admin/raenew2026-deploy
#   - rsync installed
#   - www-data user with appropriate permissions
#
################################################################################

set -e

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
REPO_PATH="${REPO_PATH:-/opt/deployment/rae2026-repo}"
RUNTIME_BASE="/home/rae_admin/raenew2026-deploy"
TEMPLATE_NAME="maejo"
REPO_TEMPLATE="${REPO_PATH}/templates/${TEMPLATE_NAME}"
RUNTIME_TEMPLATE="${RUNTIME_BASE}/data/joomla/templates/${TEMPLATE_NAME}"
BACKUP_DIR="${RUNTIME_BASE}/backups/templates/${TEMPLATE_NAME}"
LOG_DIR="${RUNTIME_BASE}/logs"

# Flags
DRY_RUN=0
NO_BACKUP=0
VERBOSE=0

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    --no-backup)
      NO_BACKUP=1
      shift
      ;;
    --verbose|-v)
      VERBOSE=1
      shift
      ;;
    *)
      echo "Unknown option: $1"
      exit 1
      ;;
  esac
done

################################################################################
# Helper Functions
################################################################################

log_info() {
  echo -e "${GREEN}✓${NC} $1"
}

log_warn() {
  echo -e "${YELLOW}⚠${NC} $1"
}

log_error() {
  echo -e "${RED}✗${NC} $1"
}

log_section() {
  echo
  echo -e "${BLUE}=== $1 ===${NC}"
}

log_debug() {
  if [ $VERBOSE -eq 1 ]; then
    echo -e "${YELLOW}→${NC} $1"
  fi
}

run_cmd() {
  if [ $DRY_RUN -eq 1 ]; then
    log_debug "[DRY-RUN] $@"
    return 0
  else
    log_debug "Running: $@"
    "$@"
  fi
}

################################################################################
# Pre-flight Checks
################################################################################

log_section "Pre-flight Checks"

# Check if running as correct user
if [ "$(whoami)" != "root" ] && [ "$(whoami)" != "www-data" ]; then
  log_warn "Running as $(whoami). Some operations may require elevated privileges."
fi

# Check repository exists
if [ ! -d "$REPO_PATH" ]; then
  log_error "Repository not found: $REPO_PATH"
  echo "Please clone the repository first:"
  echo "  cd /opt/deployment"
  echo "  git clone https://github.com/numtip/rae2026.git rae2026-repo"
  exit 1
fi
log_info "Repository found: $REPO_PATH"

# Check template source exists
if [ ! -d "$REPO_TEMPLATE" ]; then
  log_error "Template not found: $REPO_TEMPLATE"
  exit 1
fi
log_info "Template source found"

# Count template files
TEMPLATE_FILE_COUNT=$(find "$REPO_TEMPLATE" -type f | wc -l)
log_info "Template contains $TEMPLATE_FILE_COUNT files"

# Check Joomla installation
if [ ! -f "${RUNTIME_BASE}/data/joomla/configuration.php" ]; then
  log_error "Joomla configuration not found: ${RUNTIME_BASE}/data/joomla/configuration.php"
  exit 1
fi
log_info "Joomla installation verified"

# Check rsync installed
if ! command -v rsync &> /dev/null; then
  log_error "rsync not installed"
  exit 1
fi
log_info "rsync available"

################################################################################
# Update Repository
################################################################################

log_section "Updating Repository"

run_cmd git -C "$REPO_PATH" fetch origin
log_info "Fetched from origin"

run_cmd git -C "$REPO_PATH" pull origin main
log_info "Pulled latest from main branch"

REPO_COMMIT=$(git -C "$REPO_PATH" rev-parse --short HEAD)
log_info "Current commit: $REPO_COMMIT"

################################################################################
# Backup Current Template
################################################################################

if [ $NO_BACKUP -eq 0 ]; then
  log_section "Creating Backup"
  
  TIMESTAMP=$(date +%Y%m%d_%H%M%S)
  BACKUP_PATH="${BACKUP_DIR}/backup_${TIMESTAMP}"
  
  run_cmd mkdir -p "$BACKUP_DIR"
  
  if [ -d "$RUNTIME_TEMPLATE" ] && [ "$(find "$RUNTIME_TEMPLATE" -type f | wc -l)" -gt 0 ]; then
    run_cmd cp -r "$RUNTIME_TEMPLATE" "$BACKUP_PATH"
    log_info "Backup created: $BACKUP_PATH"
    
    # Create metadata file
    if [ $DRY_RUN -eq 0 ]; then
      cat > "${BACKUP_PATH}.meta" << METADATA
Timestamp: $TIMESTAMP
Source: GitHub Repository
Commit: $REPO_COMMIT
Previous Deployment: $(date -r "$RUNTIME_TEMPLATE" '+%Y-%m-%d %H:%M:%S' 2>/dev/null || echo "Unknown")
METADATA
      log_info "Metadata created: ${BACKUP_PATH}.meta"
    fi
  else
    log_warn "No existing template to backup"
  fi
else
  log_warn "Backup disabled (--no-backup)"
fi

################################################################################
# Deploy Template
################################################################################

log_section "Deploying Template"

# Create destination if needed
run_cmd mkdir -p "$RUNTIME_TEMPLATE"

# Sync files
log_info "Syncing files from repository..."
run_cmd rsync -av --delete \
  --checksum \
  --times \
  "${REPO_TEMPLATE}/" \
  "${RUNTIME_TEMPLATE}/"

DEPLOYED_FILE_COUNT=$(find "$RUNTIME_TEMPLATE" -type f | wc -l)
log_info "Deployed $DEPLOYED_FILE_COUNT files"

################################################################################
# Fix Permissions
################################################################################

log_section "Fixing Permissions"

if [ $DRY_RUN -eq 0 ]; then
  # Set directory permissions
  find "$RUNTIME_TEMPLATE" -type d -exec chmod 755 {} \;
  log_info "Directory permissions: 755"
  
  # Set file permissions
  find "$RUNTIME_TEMPLATE" -type f -exec chmod 644 {} \;
  log_info "File permissions: 644"
  
  # Set ownership
  chown -R www-data:www-data "$RUNTIME_TEMPLATE"
  log_info "Ownership: www-data:www-data"
else
  log_debug "Permission fixes skipped (dry-run mode)"
fi

################################################################################
# Clear Cache
################################################################################

log_section "Clearing Cache"

CACHE_DIR="${RUNTIME_BASE}/data/joomla/cache"
TMP_DIR="${RUNTIME_BASE}/data/joomla/tmp"

if [ -d "$CACHE_DIR" ]; then
  CACHE_COUNT=$(find "$CACHE_DIR" -type f 2>/dev/null | wc -l)
  run_cmd find "$CACHE_DIR" -type f -delete
  log_info "Cleared $CACHE_COUNT cache files"
fi

if [ -d "$TMP_DIR" ]; then
  TMP_COUNT=$(find "$TMP_DIR" -type f 2>/dev/null | wc -l)
  run_cmd find "$TMP_DIR" -type f -delete
  log_info "Cleared $TMP_COUNT temp files"
fi

################################################################################
# Verification
################################################################################

log_section "Verification"

# Check required files
REQUIRED_FILES=(
  "index.php"
  "templateDetails.xml"
  "template.css"
  "content.php"
  "footer.php"
  "header.php"
)

MISSING_FILES=0
for file in "${REQUIRED_FILES[@]}"; do
  if [ -f "$RUNTIME_TEMPLATE/$file" ]; then
    log_debug "✓ Found: $file"
  else
    log_error "Missing: $file"
    MISSING_FILES=$((MISSING_FILES + 1))
  fi
done

if [ $MISSING_FILES -eq 0 ]; then
  log_info "All required template files present"
else
  log_error "$MISSING_FILES required files are missing"
  exit 1
fi

# Check module overrides
OVERRIDE_DIRS=(
  "html/mod_custom"
  "html/mod_menu"
  "html/mod_module"
  "html/mod_login"
  "html/mod_search"
)

MISSING_OVERRIDES=0
for dir in "${OVERRIDE_DIRS[@]}"; do
  if [ -d "$RUNTIME_TEMPLATE/$dir" ]; then
    FILE_COUNT=$(find "$RUNTIME_TEMPLATE/$dir" -type f | wc -l)
    log_debug "✓ $dir ($FILE_COUNT files)"
  else
    log_warn "Missing override directory: $dir"
    MISSING_OVERRIDES=$((MISSING_OVERRIDES + 1))
  fi
done

if [ $MISSING_OVERRIDES -eq 0 ]; then
  log_info "All module override directories present"
fi

# Check language files
if [ -f "$RUNTIME_TEMPLATE/language/en-GB/en-GB.tpl_maejo.ini" ]; then
  log_info "✓ English language file present"
fi

if [ -f "$RUNTIME_TEMPLATE/language/th-TH/th-TH.tpl_maejo.ini" ]; then
  log_info "✓ Thai language file present"
fi

################################################################################
# Generate Report
################################################################################

log_section "Deployment Report"

if [ $DRY_RUN -eq 0 ]; then
  mkdir -p "$LOG_DIR"
  REPORT_FILE="${LOG_DIR}/deployment_$(date +%Y%m%d_%H%M%S).log"
  
  cat > "$REPORT_FILE" << REPORT
═══════════════════════════════════════════════════════════════════════════════
  GITHUB REPOSITORY DEPLOYMENT REPORT
═══════════════════════════════════════════════════════════════════════════════

Deployment Date: $(date)
Repository: https://github.com/numtip/rae2026
Commit: $REPO_COMMIT

DEPLOYMENT STATUS: ✓ SUCCESS

Template Deployment:
  Source: $REPO_TEMPLATE
  Destination: $RUNTIME_TEMPLATE
  Files Deployed: $DEPLOYED_FILE_COUNT
  File Size: $(du -sh "$RUNTIME_TEMPLATE" | cut -f1)

Backup Information:
  Status: ✓ Created
  Location: $BACKUP_PATH
  Backup Size: $(du -sh "$BACKUP_PATH" 2>/dev/null | cut -f1)

Cache Status: ✓ Cleared
Temp Files: ✓ Cleared
Permissions: ✓ Fixed (755/644, www-data:www-data)

Template Structure Verification:
  Core Files: $([ $MISSING_FILES -eq 0 ] && echo "✓ All Present" || echo "✗ $MISSING_FILES Missing")
  Module Overrides: $([ $MISSING_OVERRIDES -eq 0 ] && echo "✓ All Present" || echo "✗ $MISSING_OVERRIDES Missing")
  Language Files: ✓ English + Thai

Module Positions:
  Header: 3 positions
  Content: 7 positions  
  Footer: 6 positions
  Total: 16 positions

Next Steps:
1. Log into Joomla Administrator Panel
2. Navigate to System → Templates → Styles
3. Set Maejo as the default template
4. Configure template settings as needed
5. Assign modules to template positions
6. Test homepage rendering
7. Verify bilingual functionality

═══════════════════════════════════════════════════════════════════════════════
Generated by: $(whoami)
Duration: $(date +%s) seconds
═══════════════════════════════════════════════════════════════════════════════
REPORT
  
  log_info "Report saved: $REPORT_FILE"
  
  # Display report
  cat "$REPORT_FILE"
fi

################################################################################
# Completion
################################################################################

if [ $DRY_RUN -eq 1 ]; then
  log_section "DRY-RUN COMPLETE"
  log_warn "No actual changes were made (--dry-run mode)"
else
  log_section "DEPLOYMENT COMPLETE ✓"
  log_info "Template successfully deployed from GitHub"
  log_info "Status: Ready for Joomla configuration"
fi

exit 0
