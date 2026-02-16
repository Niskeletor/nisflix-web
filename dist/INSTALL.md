# NISFLIX Installation Guide

## Quick Install

1. **Copy CSS to Jellyfin**
   ```bash
   cp nisflix-complete.css /var/lib/jellyfin/customization/
   ```

2. **Enable in Jellyfin Dashboard**
   - Go to Administration → Dashboard
   - Navigate to General → Custom CSS
   - Paste content of `nisflix-complete.css`
   - Save changes

3. **Add JavaScript (Optional)**
   - Install "JavaScript" plugin from Jellyfin repository
   - Copy content of `nisflix-complete.js` to plugin settings
   - Enable plugin and restart Jellyfin

## Manual Install

### For Docker Jellyfin:
```bash
# Copy to container
docker cp nisflix-complete.css jellyfin:/var/lib/jellyfin/customization/

# Or mount volume
docker run -v ./dist:/var/lib/jellyfin/customization jellyfin/jellyfin
```

### For Jellyfin in Docker Compose:
```yaml
volumes:
  - ./nisflix-web/dist:/var/lib/jellyfin/customization:ro
```

## Verification

After installation, you should see:
- ✅ Netflix red branding (#e50914)
- ✅ Inter font in UI elements
- ✅ Bebas Neue for headings
- ✅ Smooth animations and transitions
- ✅ Debug indicator in top-right (remove in production)

## Troubleshooting

- **Styles not loading**: Check browser console for 404 errors
- **Fonts not working**: Verify Google Fonts can load
- **Animations choppy**: Disable animations phase if needed

For more help, see: docs/troubleshooting.md
