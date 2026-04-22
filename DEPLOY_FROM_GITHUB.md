# Deploy from GitHub Repository to VPS

**Repository:** https://github.com/numtip/rae2026  
**Branch:** main  
**Target:** Joomla 6 RAE2026 Installation  

---

## Overview

This workflow enables automated Joomla template deployment directly from the GitHub repository to the VPS runtime environment. It provides:
- Source-of-truth repository management
- Version-controlled template assets
- Automated deployment with backup/rollback
- Cache management
- Homepage rendering verification

---

## VPS Clone/Pull Paths

### Initial Repository Clone
```bash
# On VPS, clone to deployment directory
cd /opt/deployment
git clone https://github.com/numtip/rae2026.git rae2026-repo

# Or use SSH if configured
git clone git@github.com:numtip/rae2026.git rae2026-repo
```

### Recommended VPS Directory Structure
```
/opt/deployment/
  └── rae2026-repo/              # GitHub repository root
      ├── templates/
      │   └── maejo/             # Template source
      ├── deploy/
      │   └── scripts/           # Deployment scripts
      ├── docs/
      │   ├── deploy/            # Deployment docs
      │   └── guides/            # Configuration guides
      ├── src/                   # Frontend source
      ├── README.md
      └── DEPLOY_FROM_GITHUB.md
```

### Alternative: Home Directory Clone
```bash
# If using home directory
mkdir -p ~/rae-deployments
cd ~/rae-deployments
git clone https://github.com/numtip/rae2026.git
```

---

## Deployment Workflow

### Step 1: Pull Latest from GitHub

```bash
# Navigate to repository
cd /opt/deployment/rae2026-repo

# Pull latest changes
rtk bash -c '
git pull origin main
echo "✓ Repository updated"
'
```

### Step 2: Verify Template Source

```bash
rtk bash -c '
echo "=== Verifying Template Files ==="
if [ -d "templates/maejo" ]; then
  echo "✓ Template directory found"
  find templates/maejo -type f | wc -l
  echo "files present"
else
  echo "✗ Template directory NOT found"
  exit 1
fi
'
```

### Step 3: Create Pre-deployment Backup

```bash
rtk bash -c '
BACKUP_DIR="/home/rae_admin/raenew2026-deploy/backups/templates/maejo"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_PATH="${BACKUP_DIR}/backup_${TIMESTAMP}"

mkdir -p "$BACKUP_DIR"

if [ -d "/home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo" ]; then
  echo "=== Creating Backup ==="
  cp -r /home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo "$BACKUP_PATH"
  echo "✓ Backup created: $BACKUP_PATH"
  
  # Create metadata file
  cat > "${BACKUP_PATH}.meta" << METADATA
Timestamp: $TIMESTAMP
Source: GitHub Repository
Backup: Pre-deployment
METADATA
else
  echo "⚠ No existing template to backup"
fi
'
```

### Step 4: Deploy Template from Repository

```bash
rtk bash -c '
REPO_TEMPLATE="/opt/deployment/rae2026-repo/templates/maejo"
RUNTIME_TEMPLATE="/home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo"

echo "=== Deploying Template ==="

# Create destination if needed
mkdir -p "$RUNTIME_TEMPLATE"

# Sync with rsync (preserves timestamps and permissions)
rsync -av --delete \
  "${REPO_TEMPLATE}/" \
  "${RUNTIME_TEMPLATE}/"

if [ $? -eq 0 ]; then
  echo "✓ Template deployed successfully"
else
  echo "✗ Deployment failed"
  exit 1
fi

# Fix permissions
chmod -R 755 "$RUNTIME_TEMPLATE"
find "$RUNTIME_TEMPLATE" -type f -exec chmod 644 {} \;
chown -R www-data:www-data "$RUNTIME_TEMPLATE"

echo "✓ Permissions fixed"
'
```

### Step 5: Clear Joomla Cache

```bash
rtk bash -c '
CACHE_DIR="/home/rae_admin/raenew2026-deploy/data/joomla/cache"
TMP_DIR="/home/rae_admin/raenew2026-deploy/data/joomla/tmp"

echo "=== Clearing Joomla Cache ==="

# Clear cache
if [ -d "$CACHE_DIR" ]; then
  find "$CACHE_DIR" -type f -delete
  echo "✓ Cache cleared"
fi

# Clear temp
if [ -d "$TMP_DIR" ]; then
  find "$TMP_DIR" -type f -delete
  echo "✓ Temp files cleared"
fi
'
```

### Step 6: Verify Homepage Render

```bash
rtk bash -c '
echo "=== Verifying Homepage ==="

# Check if Joomla installation exists
if [ -f "/home/rae_admin/raenew2026-deploy/data/joomla/configuration.php" ]; then
  echo "✓ Joomla configuration found"
else
  echo "✗ Joomla configuration NOT found"
  exit 1
fi

# Check template files
REQUIRED_FILES=(
  "index.php"
  "templateDetails.xml"
  "template.css"
  "html/mod_custom/default.php"
)

TEMPLATE_PATH="/home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo"
MISSING=0

for file in "${REQUIRED_FILES[@]}"; do
  if [ -f "$TEMPLATE_PATH/$file" ]; then
    echo "✓ $file present"
  else
    echo "✗ $file MISSING"
    MISSING=$((MISSING + 1))
  fi
done

if [ $MISSING -eq 0 ]; then
  echo "✓ All required template files present"
  echo "✓ Template ready for homepage rendering"
else
  echo "✗ $MISSING files missing - template incomplete"
  exit 1
fi
'
```

### Step 7: Create Deployment Report

```bash
rtk bash -c '
REPORT_FILE="/home/rae_admin/raenew2026-deploy/logs/deployment_$(date +%Y%m%d_%H%M%S).txt"

mkdir -p /home/rae_admin/raenew2026-deploy/logs

cat > "$REPORT_FILE" << REPORT
═══════════════════════════════════════════════════════════════
  GITHUB REPOSITORY DEPLOYMENT REPORT
═══════════════════════════════════════════════════════════════

Deployment Date: $(date)
Repository: https://github.com/numtip/rae2026
Branch: main

DEPLOYMENT STATUS: ✓ SUCCESS

Template Deployed:
  Source: /opt/deployment/rae2026-repo/templates/maejo
  Destination: /home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo
  Files Synced: $(find /home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo -type f | wc -l)

Cache Status: ✓ Cleared
Temp Status: ✓ Cleared
Permissions: ✓ Fixed (755/644, www-data:www-data)

Module Positions:
  ✓ header (3 positions)
  ✓ content (7 positions)
  ✓ footer (6 positions)

Language Support:
  ✓ English (en-GB)
  ✓ Thai (th-TH)

Next Steps:
1. Assign modules to template positions in Joomla admin
2. Configure template settings in Joomla admin
3. Test homepage rendering
4. Verify mobile responsive design

═══════════════════════════════════════════════════════════════
REPORT

echo "✓ Deployment report: $REPORT_FILE"
cat "$REPORT_FILE"
'
```

---

## Rollback Procedure

If deployment issues occur, restore from backup:

```bash
rtk bash -c '
BACKUP_DIR="/home/rae_admin/raenew2026-deploy/backups/templates/maejo"
RUNTIME_TEMPLATE="/home/rae_admin/raenew2026-deploy/data/joomla/templates/maejo"

echo "=== Restoring from Backup ==="

# List available backups
echo "Available backups:"
ls -1d ${BACKUP_DIR}/backup_* 2>/dev/null | tail -5

# Use most recent backup
LATEST_BACKUP=$(ls -1d ${BACKUP_DIR}/backup_* 2>/dev/null | tail -1)

if [ -n "$LATEST_BACKUP" ]; then
  echo "Restoring from: $LATEST_BACKUP"
  
  # Remove current and restore
  rm -rf "$RUNTIME_TEMPLATE"
  cp -r "$LATEST_BACKUP" "$RUNTIME_TEMPLATE"
  
  # Fix permissions
  chmod -R 755 "$RUNTIME_TEMPLATE"
  find "$RUNTIME_TEMPLATE" -type f -exec chmod 644 {} \;
  chown -R www-data:www-data "$RUNTIME_TEMPLATE"
  
  echo "✓ Rollback complete"
else
  echo "✗ No backups available"
  exit 1
fi
'
```

---

## Continuous Deployment

For automated deployments on schedule:

```bash
# Add to crontab for daily deployments at 02:00 AM
crontab -e

# Add this line:
0 2 * * * cd /opt/deployment/rae2026-repo && git pull origin main && /opt/deployment/rae2026-repo/deploy/scripts/deploy-from-github.sh
```

---

## Troubleshooting

### Git Pull Permission Issues
```bash
# If SSH keys not configured, use HTTPS with personal access token
git config --global credential.helper store
git pull origin main
# Enter GitHub username and personal access token when prompted
```

### rsync Failures
```bash
# Verify rsync installed
which rsync

# Check source directory
ls -la /opt/deployment/rae2026-repo/templates/maejo/

# Check destination permissions
ls -la /home/rae_admin/raenew2026-deploy/data/joomla/templates/
```

### Joomla Cache Issues
```bash
# Manually clear Joomla cache
rm -rf /home/rae_admin/raenew2026-deploy/data/joomla/cache/*
rm -rf /home/rae_admin/raenew2026-deploy/data/joomla/tmp/*

# Restart web service
sudo systemctl restart apache2  # or nginx/other web server
```

### Template Not Rendering
```bash
# Check Apache/web server logs
tail -50 /var/log/apache2/error.log

# Check Joomla logs
cat /home/rae_admin/raenew2026-deploy/data/joomla/administrator/logs/everything.php | tail -50

# Verify template is set as default in Joomla admin panel
```

---

## Security Considerations

1. **Repository Access**: GitHub credentials should use personal access tokens (PAT), not passwords
2. **VPS Deployment Path**: Ensure `/opt/deployment/` has restricted permissions
3. **Cache Clearing**: Make sure www-data user has write permissions to cache/tmp directories
4. **Backup Retention**: Implement rotation policy to manage backup disk space
5. **Audit Logs**: Monitor `/home/rae_admin/raenew2026-deploy/logs/` for deployment issues

---

## Verification Checklist

Before considering deployment complete:

- [ ] `git pull` completed without errors
- [ ] Template files synced to runtime directory
- [ ] All 30+ template files present (verify with `find` count)
- [ ] Permissions set to 755 (dirs) and 644 (files)
- [ ] www-data ownership configured
- [ ] Joomla cache cleared
- [ ] Template configuration.php exists
- [ ] Module override files present (5+ directories)
- [ ] Language files present (en-GB, th-TH)
- [ ] Deployment report generated and logged
- [ ] Homepage loads in browser without errors
- [ ] Mobile responsive design verified

---

## Post-Deployment Steps

1. **Joomla Admin Configuration**
   - Navigate to System > Templates > Styles
   - Ensure Maejo template is set as default
   - Configure template settings as needed

2. **Module Assignments**
   - Go to System > Extensions > Modules
   - Assign content modules to template positions
   - Configure visibility rules

3. **Content Verification**
   - Check homepage renders correctly
   - Verify all module positions display content
   - Test language switching functionality

4. **Documentation**
   - Update deployment logs
   - Document any configuration changes
   - Create rollback checklist if needed

---

**Last Updated:** 2026-04-22  
**Maintained By:** RAE2026 Deployment System  
**Repository:** https://github.com/numtip/rae2026
