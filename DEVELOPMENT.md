# Development Guide - Interview Helper Add-on

This guide covers development setup, coding standards, deployment procedures, and maintenance for the Google Meet Interview Helper Add-on.

## 🛠️ Development Environment Setup

### Prerequisites

- Google account with access to Google Apps Script
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)
- Node.js (optional, for clasp CLI)

### Local Development Setup

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd interview-helper
   ```

2. **Install Development Tools (Optional)**
   ```bash
   # Install clasp for command-line development
   npm install -g @google/clasp
   
   # Login to Google account
   clasp login
   ```

3. **Project Structure Overview**
   ```
   src/meet-interview-addon/
   ├── appsscript.json    # Apps Script manifest
   ├── Code.gs           # Main application code
   └── README.md         # Add-on documentation
   ```

## 🔧 Development Workflow

### Option 1: Apps Script Web Editor (Recommended)

1. **Create New Project**
   - Go to [script.google.com](https://script.google.com)
   - Click "New Project"
   - Rename project to "Interview Helper"

2. **Setup Code**
   - Replace default `Code.gs` with contents from `src/meet-interview-addon/Code.gs`
   - Go to Project Settings → Show "appsscript.json" manifest file
   - Replace with contents from `src/meet-interview-addon/appsscript.json`

3. **Development Cycle**
   - Edit code in web editor
   - Save changes (Ctrl+S)
   - Test functions using the execution log
   - Deploy for testing in Meet

### Option 2: Local Development with clasp

1. **Initialize Project**
   ```bash
   cd src/meet-interview-addon
   clasp create --type standalone --title "Interview Helper"
   ```

2. **Development Cycle**
   ```bash
   # Edit files locally
   vim Code.gs
   
   # Push changes to Apps Script
   clasp push
   
   # Pull changes from Apps Script
   clasp pull
   
   # Open in web editor
   clasp open
   ```

## 📝 Code Structure and Standards

### File Organization

```javascript
// Code.gs structure:
// 1. Constants and Configuration
// 2. Event Handlers  
// 3. UI Building Functions
// 4. Business Logic
// 5. State Management
// 6. Utility Functions
```

### Coding Standards

#### Naming Conventions
```javascript
// Constants: UPPER_SNAKE_CASE
const USER_STATE_KEY = 'IH_STATE_V1';

// Functions: camelCase with trailing underscore for private
function handleSetupSubmit(e) { }    // Public handler
function buildHomeCard_(state) { }   // Private helper

// Variables: camelCase
const userState = getState_();
```

#### Function Documentation
```javascript
/**
 * Generates question suggestions from the built-in question bank
 * @param {string} role - The interview role (developer, pm, etc.)
 * @param {string} round - The interview round (coding, behavioral, etc.)
 * @returns {Array<Object>} Array of question objects with id, text, source, category
 */
function generateSuggestionsFromBank_(role, round) {
  // Implementation
}
```

#### Error Handling
```javascript
function getState_() {
  try {
    const raw = props.getProperty(USER_STATE_KEY);
    return raw ? JSON.parse(raw) : defaultState_();
  } catch (e) {
    console.error('Error parsing state:', e);
    return defaultState_();
  }
}
```

### Data Structures

#### State Object
```javascript
{
  role: string,              // Selected role
  round: string,             // Selected round
  suggestions: Array<{       // Available questions
    id: string,
    text: string,
    source: 'bank' | 'custom',
    category: string
  }>,
  pending: Array<string>,    // Question IDs not yet asked
  asked: Array<{             // Asked questions with metadata
    id: string,
    text: string,
    rating: 'strong' | 'mixed' | 'weak' | '',
    notes: string,
    ts: number
  }>,
  activeQuestionId: string   // Currently active question
}
```

## 🚀 Deployment

### Test Deployment

1. **Deploy from Apps Script Editor**
   ```
   1. Click "Deploy" → "Test deployments"
   2. Click "Install" next to "Google Workspace Add-on"
   3. Grant required permissions
   4. Note the deployment ID for testing
   ```

2. **Test in Google Meet**
   ```
   1. Open Google Meet
   2. Start or join a meeting
   3. Click add-ons button (puzzle piece) in sidebar
   4. Select "Interview Helper"
   5. Verify functionality
   ```

### Production Deployment

#### Prerequisites
- Google Cloud Project
- OAuth consent screen configured
- Add-on reviewed and approved (if publishing to Marketplace)

#### Steps

1. **Prepare for Production**
   ```javascript
   // Update version in appsscript.json
   {
     "timeZone": "America/Los_Angeles",
     "dependencies": {},
     "exceptionLogging": "STACKDRIVER",
     "runtimeVersion": "V8"
   }
   ```

2. **Create Production Deployment**
   ```
   1. In Apps Script: Deploy → New deployment
   2. Type: Google Workspace Add-on
   3. Description: Production release v1.0
   4. Execute as: Me
   5. Who has access: Anyone within organization
   ```

3. **Google Workspace Marketplace (Optional)**
   ```
   1. Go to Google Workspace Marketplace SDK
   2. Create new listing
   3. Upload add-on configuration
   4. Submit for review
   5. Publish after approval
   ```

### Deployment Checklist

- [ ] All tests pass (see TESTING.md)
- [ ] Code reviewed and approved
- [ ] Version number updated
- [ ] OAuth scopes minimized
- [ ] Error handling implemented
- [ ] Performance optimized
- [ ] Documentation updated
- [ ] Backup of previous version created

## 🔍 Debugging and Troubleshooting

### Apps Script Debugging

1. **Execution Transcript**
   ```javascript
   function debugState() {
     const state = getState_();
     console.log('Current state:', JSON.stringify(state, null, 2));
   }
   ```

2. **Stackdriver Logging**
   ```javascript
   function logError(error, context) {
     console.error(`Error in ${context}:`, error);
     // Logs appear in Google Cloud Console
   }
   ```

3. **Common Debug Patterns**
   ```javascript
   // Debug UI building
   function testCardBuild() {
     const state = defaultState_();
     state.role = 'developer';
     state.round = 'coding';
     const card = buildHomeCard_(state);
     console.log('Card built successfully');
   }
   
   // Debug event handling
   function testEventHandler() {
     const mockEvent = {
       commonEventObject: {
         formInputs: {
           role: { stringInputs: { value: ['developer'] } }
         }
       }
     };
     const result = handleSetupSubmit(mockEvent);
     console.log('Handler result:', result);
   }
   ```

### Meet Integration Issues

1. **Add-on Not Appearing**
   - Check manifest configuration
   - Verify deployment is active
   - Ensure correct Google account

2. **Permission Errors**
   - Review OAuth scopes in manifest
   - Re-authorize if scopes changed
   - Check Google Cloud Console permissions

3. **UI Rendering Issues**
   - Validate CardService syntax
   - Check for JavaScript errors in console
   - Test UI components individually

## 🔧 Maintenance and Updates

### Version Management

```javascript
// Add version tracking to state
const APP_VERSION = '1.0.0';

function migrateState_(state) {
  if (!state.version || state.version < '1.0.0') {
    // Perform migration
    state.version = APP_VERSION;
  }
  return state;
}
```

### Performance Monitoring

```javascript
function performanceLog_(operation, duration) {
  if (duration > 1000) { // Log slow operations
    console.warn(`Slow operation: ${operation} took ${duration}ms`);
  }
}

function timedOperation_(operation, fn) {
  const start = Date.now();
  const result = fn();
  const duration = Date.now() - start;
  performanceLog_(operation, duration);
  return result;
}
```

### Feature Flags

```javascript
const FEATURE_FLAGS = {
  AI_SUGGESTIONS: false,
  ADVANCED_ANALYTICS: false,
  CUSTOM_THEMES: false
};

function isFeatureEnabled_(feature) {
  return FEATURE_FLAGS[feature] || false;
}
```

## 🔄 CI/CD Pipeline (Advanced)

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy to Apps Script

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install clasp
      run: npm install -g @google/clasp
    
    - name: Deploy to Apps Script
      env:
        CLASP_CREDENTIALS: ${{ secrets.CLASP_CREDENTIALS }}
      run: |
        echo "$CLASP_CREDENTIALS" > ~/.clasprc.json
        cd src/meet-interview-addon
        clasp push
```

### Pre-commit Hooks

```bash
# Install pre-commit hooks
npm install --save-dev husky lint-staged

# package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.gs": ["eslint --fix", "git add"],
    "*.json": ["prettier --write", "git add"]
  }
}
```

## 📊 Analytics and Monitoring

### Usage Analytics

```javascript
function trackUsage_(action, metadata = {}) {
  const event = {
    timestamp: new Date().toISOString(),
    action: action,
    user: Session.getActiveUser().getEmail(),
    metadata: metadata
  };
  
  // Log to Apps Script or external analytics service
  console.log('Analytics:', JSON.stringify(event));
}

// Usage examples
trackUsage_('question_asked', { role: 'developer', round: 'coding' });
trackUsage_('rating_given', { rating: 'strong' });
```

### Error Reporting

```javascript
function reportError_(error, context) {
  const errorReport = {
    timestamp: new Date().toISOString(),
    error: error.toString(),
    stack: error.stack,
    context: context,
    user: Session.getActiveUser().getEmail(),
    version: APP_VERSION
  };
  
  // Send to error tracking service
  console.error('Error Report:', JSON.stringify(errorReport));
}
```

## 🔐 Security Considerations

### Data Privacy
- Minimize data collection
- Use user properties (not script properties) for personal data
- Implement data retention policies
- Provide data export/deletion options

### OAuth Scopes
```json
{
  "oauthScopes": [
    "https://www.googleapis.com/auth/userinfo.email"
  ]
}
```

### Input Validation
```javascript
function sanitizeInput_(input) {
  if (typeof input !== 'string') return '';
  return input.trim().substring(0, 1000); // Limit length
}

function validateRole_(role) {
  const validRoles = ROLES.map(r => r.value);
  return validRoles.includes(role) ? role : '';
}
```

## 📚 Resources and References

### Google Apps Script
- [Apps Script Documentation](https://developers.google.com/apps-script)
- [Workspace Add-ons Guide](https://developers.google.com/workspace/add-ons)
- [CardService Reference](https://developers.google.com/apps-script/reference/card-service)

### Development Tools
- [clasp CLI](https://github.com/google/clasp)
- [Apps Script API](https://developers.google.com/apps-script/api)
- [Google Cloud Console](https://console.cloud.google.com)

### Best Practices
- [Apps Script Best Practices](https://developers.google.com/apps-script/guides/support/best-practices)
- [Workspace Add-on Best Practices](https://developers.google.com/workspace/add-ons/concepts/best-practices)

---

**Next Steps:** 
1. Complete development setup using this guide
2. Follow [TESTING.md](TESTING.md) for comprehensive testing
3. Review [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for system design details
