# Features Overview

Detailed feature breakdown of the Unraid Dashboard.

## Dashboard Tabs

### 1. System Resources Tab

Displays comprehensive system information:

#### CPU Section
- **CPU Brand**: Full processor name (e.g., Intel Core i7-9700K)
- **Core Count**: Physical and logical cores
- **Clock Speed**: Current CPU frequency
- **Load Percentage**: Real-time CPU usage with visual progress bar
- **Color-coded**: Green gradient progress indicator

#### Memory Section
- **Total RAM**: Total system memory
- **Used Memory**: Currently allocated memory
- **Free Memory**: Available memory
- **Usage Percentage**: Visual progress bar
- **Color-coded**: Blue gradient progress indicator

#### Disk Usage Section
- **Multi-disk Support**: Shows all mounted filesystems
- **Per-disk Information**:
  - Mount point (e.g., /, /mnt/user)
  - Filesystem type (ext4, btrfs, xfs)
  - Total capacity
  - Used space
  - Available space
  - Usage percentage with progress bar
- **Color-coded**: Orange gradient progress indicators

#### Network Section
- **All Network Interfaces**: eth0, eth1, docker0, etc.
- **Per-interface Statistics**:
  - Received bytes (total and per second)
  - Transmitted bytes (total and per second)
  - Real-time transfer rates

#### Auto-refresh
- Updates every 5 seconds
- Last update timestamp displayed
- Smooth transitions

---

### 2. Docker Services Tab

Complete Docker container management:

#### Container List View
- **Grid Layout**: Responsive card-based display
- **Container Count**: Total number of containers shown
- **Manual Refresh**: Button to force refresh

#### Per-Container Information

**Header Section**:
- Container name (large, prominent)
- Status badge (color-coded):
  - Green: Running
  - Gray: Stopped/Exited
  - Orange: Paused

**Details Section**:
- Docker image name
- Current status text
- Creation timestamp
- Container ID

**Resource Usage** (for running containers):
- CPU usage percentage
- Memory usage (used / limit)
- Memory usage percentage
- Real-time statistics

**Port Mappings**:
- List of exposed ports
- Format: `host_port:container_port`
- Color-coded badges

**Action Buttons**:
- **Running Containers**:
  - Restart button (orange)
  - Stop button (red)
- **Stopped Containers**:
  - Start button (green)

**Visual Indicators**:
- Left border color matches status
- Hover effects for interactivity
- Smooth transitions

---

### 3. Database Tab

MariaDB connection and management:

#### Connection Status
- **Connected State**:
  - Large green checkmark (✓)
  - "Connected Successfully" message
  - Ready indicator
  - Green border

- **Disconnected State**:
  - Large red X (✗)
  - "Connection Failed" message
  - Error details
  - Red border

#### Connection Information Panel
- Database host address
- Port number
- Database name
- All displayed in organized format

#### Test Connection Button
- Manual connection testing
- Refreshes connection status
- Green styled button

#### Information Card
- Explains database integration
- Setup instructions
- Configuration guidance

---

## Responsive Design

### Desktop View (>768px)
- Multi-column grid layouts
- Side-by-side resource cards
- Maximum information density
- Hover effects and transitions
- Full feature set visible

### Tablet View (768px - 480px)
- Responsive grid adjusts columns
- Maintains readability
- Touch-friendly buttons
- Optimal spacing
- Stacked layouts where appropriate

### Mobile/iPhone View (<480px)
- Single column layout
- Full-width cards
- Large touch targets
- Simplified navigation
- Optimized font sizes
- Horizontal scrolling for tabs
- Compact information display
- Priority information first

---

## User Interface Elements

### Color Scheme
- **Background**: Dark (#0f0f0f)
- **Cards**: Gradient dark gray (#1e1e1e to #2a2a2a)
- **Primary Color**: Green (#4CAF50)
- **Success**: Green
- **Warning**: Orange (#FF9800)
- **Error**: Red (#f44336)
- **Info**: Blue (#2196F3)
- **Text**: White/Light gray

### Typography
- **Headings**: System fonts, optimized weights
- **Body**: -apple-system, BlinkMacSystemFont, Segoe UI
- **Monospace**: For technical data (ports, IDs)

### Interactive Elements
- **Buttons**: Gradient backgrounds, hover effects
- **Cards**: Subtle shadows, hover lift effect
- **Progress Bars**: Smooth animated fills
- **Tabs**: Active state with bottom border
- **Status Badges**: Rounded, color-coded

---

## Performance Features

### Automatic Updates
- Dashboard auto-refreshes every 5 seconds
- Timestamp shows last update time
- No page reload required
- Smooth data transitions

### Efficient Loading
- Component-level loading states
- Error boundaries
- Graceful error handling
- Skeleton screens during load

### Optimizations
- React component memoization
- Efficient re-rendering
- Minimal API calls
- Cached static assets
- Gzip compression

---

## Accessibility Features

### Visual
- High contrast dark theme
- Color-coded status indicators
- Progress bars with percentages
- Clear typography
- Adequate spacing

### Mobile
- Touch-friendly targets (44px minimum)
- Swipe-friendly navigation
- Responsive images
- Viewport optimized
- Safe area padding (iPhone notch)

---

## Data Visualization

### Progress Bars
- Animated width transitions
- Percentage labels
- Color gradients:
  - CPU: Green
  - Memory: Blue
  - Disk: Orange
- Smooth 0.5s transitions

### Status Indicators
- Color-coded badges
- Icon indicators (✓, ✗)
- Border highlights
- Background colors
- State-specific styling

### Resource Cards
- Gradient backgrounds
- Organized information
- Hierarchical typography
- Consistent spacing
- Shadow depth

---

## Navigation

### Tab System
- Three main tabs
- Active state highlighting
- Smooth transitions
- Horizontal scroll on mobile
- Keyboard accessible

### Layout
- Fixed header with title
- Timestamp in header
- Tabbed navigation below header
- Main content area
- Responsive padding

---

## Interactive Features

### Container Control
- Click to start containers
- Click to stop containers
- Click to restart containers
- Immediate feedback
- Auto-refresh after action
- Error alerts if action fails

### Refresh Controls
- Manual refresh buttons
- Auto-refresh toggle
- Last update indicator
- Loading states

### Database Testing
- Test connection button
- Real-time status updates
- Error message display
- Connection verification

---

## Error Handling

### API Errors
- User-friendly error messages
- Retry mechanisms
- Fallback states
- Error boundaries

### Connection Issues
- Docker socket errors handled
- Database connection failures shown
- Network timeout handling
- Graceful degradation

### User Feedback
- Loading indicators
- Success confirmations
- Error alerts
- Status messages

---

## Security Features

### Read-Only Docker Access
- Socket mounted as read-only
- Prevents container creation
- Safe monitoring

### Database Security
- Credentials in environment variables
- Connection pooling
- Prepared statements
- Input validation

### Container Security
- Non-root user
- Minimal permissions
- Isolated network
- Secure defaults

---

## Customization Options

Users can modify:
- Refresh interval (in App.js)
- Color scheme (in CSS files)
- Database connection (environment variables)
- Port mappings (docker-compose.yml)
- API timeout (in api.js)
- Container resource limits

---

## Browser Support

### Desktop
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Mobile
- iOS Safari 14+
- Chrome Mobile 90+
- Samsung Internet 14+

### Required Features
- CSS Grid
- Flexbox
- ES6+ JavaScript
- Fetch API
- CSS Variables

---

## Future Enhancements

Potential additions:
- Historical charts (CPU/memory over time)
- Alert notifications (email/push)
- Container logs viewer
- Volume management
- Image management
- Network management
- User authentication
- Multi-server support
- Export data (CSV/JSON)
- Custom widgets
- Theme customization
- Webhook integrations

---

This dashboard provides a complete, production-ready solution for monitoring and managing Unraid systems with an intuitive, responsive interface optimized for both desktop and mobile devices.
