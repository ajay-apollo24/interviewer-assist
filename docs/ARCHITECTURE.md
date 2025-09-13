# Architecture Overview - Interview Helper Add-on

This document provides a comprehensive overview of the system architecture, design decisions, and technical implementation of the Google Meet Interview Helper Add-on.

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Google Meet   │    │  Apps Script     │    │ Google Cloud    │
│   (Frontend)    │◄──►│  Runtime         │◄──►│ Services        │
│                 │    │                  │    │                 │
│ • UI Rendering  │    │ • Business Logic │    │ • Authentication│
│ • User Events   │    │ • State Mgmt     │    │ • Logging       │
│ • Add-on Panel  │    │ • Question Bank  │    │ • Properties    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### Component Architecture

```
Interview Helper Add-on
├── Presentation Layer (CardService UI)
│   ├── Setup Section (Role/Round Selection)
│   ├── Suggestions Section (Question Bank)
│   ├── Custom Questions Section
│   └── Active Question Section (Notes/Rating)
│
├── Business Logic Layer
│   ├── Question Management
│   │   ├── Bank Question Generation
│   │   ├── Custom Question Handling
│   │   └── Question Suggestion Algorithm
│   │
│   ├── Interview Flow Control
│   │   ├── State Transitions
│   │   ├── Progress Tracking
│   │   └── Next Question Logic
│   │
│   └── Data Validation & Processing
│       ├── Input Sanitization
│       ├── State Validation
│       └── Error Handling
│
└── Data Layer
    ├── State Management (PropertiesService)
    ├── Question Bank (Static Data)
    └── User Preferences (Persistent Storage)
```

## 🔧 Technical Stack

### Core Technologies
- **Platform**: Google Apps Script (V8 Runtime)
- **UI Framework**: Google Workspace Add-ons (CardService)
- **Storage**: PropertiesService (User Properties)
- **Integration**: Google Meet Add-on API
- **Language**: JavaScript (ES6+)

### Dependencies
```json
{
  "dependencies": {},
  "oauthScopes": [
    "https://www.googleapis.com/auth/userinfo.email"
  ],
  "runtimeVersion": "V8"
}
```

## 📊 Data Models

### State Model
```javascript
interface InterviewState {
  role: 'developer' | 'pm' | 'designer' | 'data-scientist' | '';
  round: 'problem-solving' | 'system-design' | 'behavioral' | 'coding' | '';
  suggestions: Question[];
  pending: string[];        // Question IDs
  asked: AskedQuestion[];
  activeQuestionId: string;
  version?: string;         // For future migrations
}
```

### Question Model
```javascript
interface Question {
  id: string;              // UUID
  text: string;            // Question content
  source: 'bank' | 'custom';
  category: string;        // e.g., 'fundamentals', 'scaling'
}

interface AskedQuestion {
  id: string;
  text: string;
  rating: 'strong' | 'mixed' | 'weak' | '';
  notes: string;
  ts: number;              // Timestamp
}
```

### Question Bank Structure
```javascript
interface QuestionBank {
  [role: string]: {
    [round: string]: {
      [category: string]: string[]  // Array of question texts
    }
  }
}
```

## 🔄 Application Flow

### 1. Initialization Flow
```mermaid
graph TD
    A[User Opens Add-on] --> B[onHomepage() Called]
    B --> C[getState_() Retrieves User State]
    C --> D{State Exists?}
    D -->|Yes| E[Load Existing State]
    D -->|No| F[Create Default State]
    E --> G[buildHomeCard_()]
    F --> G
    G --> H[Render UI in Meet Sidebar]
```

### 2. Question Selection Flow
```mermaid
graph TD
    A[User Selects Role/Round] --> B[handleSetupSubmit()]
    B --> C[Update State with Selection]
    C --> D[generateSuggestionsFromBank_()]
    D --> E[Populate Suggestions Array]
    E --> F[Update Pending Questions]
    F --> G[saveState_()]
    G --> H[Rebuild UI Card]
```

### 3. Interview Execution Flow
```mermaid
graph TD
    A[User Clicks 'Ask' Button] --> B[handleAskQuestion()]
    B --> C[Move Question from Pending to Asked]
    C --> D[Set as Active Question]
    D --> E[Show Rating/Notes Section]
    E --> F[User Provides Rating/Notes]
    F --> G[handleRateQuestion() / handleSaveNotes()]
    G --> H[Update Asked Question Data]
    H --> I[User Clicks 'Suggest Next']
    I --> J[suggestNext_() Algorithm]
    J --> K[Select Next Optimal Question]
```

## 🧠 Core Algorithms

### Question Suggestion Algorithm
```javascript
function suggestNext_(state) {
  // Priority 1: Follow-up questions for weak/mixed ratings
  if (hasRecentWeakRating(state)) {
    const followUp = findCategoryFollowUp(state);
    if (followUp) return followUp;
  }
  
  // Priority 2: Next pending question in order
  return getNextPendingQuestion(state);
}
```

### State Management Strategy
```javascript
// Optimistic updates with error recovery
function updateState_(updateFn) {
  const currentState = getState_();
  const backupState = JSON.parse(JSON.stringify(currentState));
  
  try {
    const newState = updateFn(currentState);
    saveState_(newState);
    return newState;
  } catch (error) {
    saveState_(backupState); // Rollback on error
    throw error;
  }
}
```

## 🎨 UI Architecture

### CardService Structure
```javascript
Card
├── Header (Title + Subtitle)
├── Setup Section
│   ├── Role Dropdown
│   └── Round Dropdown
├── Suggestions Section
│   └── Question List (with Ask buttons)
├── Custom Questions Section
│   ├── Text Input
│   └── Add Button
└── Active Question Section (conditional)
    ├── Question Display
    ├── Rating Buttons
    ├── Notes Input
    └── Action Buttons
```

### Event Handling Pattern
```javascript
// Consistent event handler pattern
function handleUserAction(e) {
  try {
    // 1. Extract form data
    const formData = extractFormData(e);
    
    // 2. Validate input
    const validatedData = validateInput(formData);
    
    // 3. Update state
    const newState = updateState_(state => {
      // State mutation logic
      return modifiedState;
    });
    
    // 4. Rebuild UI
    return buildHomeCard_(newState);
    
  } catch (error) {
    return buildErrorCard_(error);
  }
}
```

## 🔒 Security Architecture

### Data Privacy
- **User Isolation**: Each user's state stored in separate PropertiesService namespace
- **Minimal Scopes**: Only requests essential OAuth permissions
- **No External Calls**: All processing happens within Google's infrastructure

### Input Validation
```javascript
// Multi-layer validation
function validateAndSanitize_(input, type) {
  // 1. Type validation
  if (typeof input !== 'string') return '';
  
  // 2. Length limits
  const sanitized = input.trim().substring(0, MAX_LENGTH[type]);
  
  // 3. Content validation
  return isValidContent(sanitized, type) ? sanitized : '';
}
```

## 📈 Performance Considerations

### Optimization Strategies

1. **Lazy Loading**
   ```javascript
   // Generate suggestions only when needed
   if (state.role && state.round && !state.suggestions.length) {
     state.suggestions = generateSuggestionsFromBank_(state.role, state.round);
   }
   ```

2. **State Minimization**
   ```javascript
   // Store only essential data
   function minimizeState_(state) {
     return {
       ...state,
       // Remove computed fields that can be regenerated
       suggestions: state.suggestions.filter(s => s.source === 'custom')
     };
   }
   ```

3. **Efficient UI Updates**
   ```javascript
   // Rebuild only changed sections
   function buildIncrementalCard_(state, changedSection) {
     const card = getBaseCard_();
     
     switch (changedSection) {
       case 'suggestions':
         card.addSection(buildSuggestionsSection_(state));
         break;
       // ... other sections
     }
     
     return card;
   }
   ```

### Performance Metrics
- **Cold Start**: < 2 seconds (first load)
- **Warm Updates**: < 500ms (subsequent interactions)
- **State Size**: < 100KB (typical interview session)
- **Memory Usage**: < 10MB (Apps Script limit: 100MB)

## 🔮 Extensibility Design

### Plugin Architecture (Future)
```javascript
// Extensible question generation
const QUESTION_GENERATORS = {
  'bank': generateSuggestionsFromBank_,
  'ai': generateAIQuestions_,
  'custom': generateCustomQuestions_
};

function generateQuestions_(type, ...args) {
  const generator = QUESTION_GENERATORS[type];
  return generator ? generator(...args) : [];
}
```

### Configuration Management
```javascript
// Feature flags for gradual rollout
const CONFIG = {
  features: {
    aiSuggestions: false,
    advancedAnalytics: false,
    customThemes: false
  },
  limits: {
    maxCustomQuestions: 50,
    maxNotesLength: 2000,
    sessionTimeout: 3600000 // 1 hour
  }
};
```

## 🚀 Deployment Architecture

### Environment Strategy
```
Development → Testing → Staging → Production
     ↓           ↓        ↓          ↓
   Local      Test     Preview    Live
   Editor   Deployment  Deploy   Deploy
```

### Version Management
```javascript
// Semantic versioning with migration support
const VERSION_HISTORY = {
  '1.0.0': { migrations: [], features: ['basic-questions'] },
  '1.1.0': { migrations: ['addTimestamps'], features: ['ratings'] },
  '2.0.0': { migrations: ['restructureState'], features: ['ai-suggestions'] }
};
```

## 🔧 Monitoring and Observability

### Logging Strategy
```javascript
// Structured logging for different environments
function log_(level, message, metadata = {}) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level: level,
    message: message,
    metadata: metadata,
    version: APP_VERSION,
    user: Session.getActiveUser().getEmail()
  };
  
  console[level](JSON.stringify(logEntry));
}
```

### Health Checks
```javascript
function healthCheck_() {
  const checks = {
    stateAccess: testStateAccess_(),
    questionBank: testQuestionBank_(),
    uiRendering: testUIRendering_()
  };
  
  return Object.values(checks).every(check => check.status === 'ok');
}
```

## 📚 Design Patterns Used

### 1. **State Pattern**
- Manages interview state transitions
- Encapsulates state-specific behavior

### 2. **Strategy Pattern**
- Question generation strategies
- Rating algorithms

### 3. **Observer Pattern**
- UI updates based on state changes
- Event-driven architecture

### 4. **Factory Pattern**
- Question object creation
- UI component generation

### 5. **Command Pattern**
- User action handlers
- Undo/redo functionality (future)

## 🔄 Data Flow Diagram

```
User Action → Event Handler → State Update → UI Rebuild → User Interface
     ↑                                                          ↓
     └─────────────── User Interaction ←─────────────────────────┘

Detailed Flow:
1. User interacts with UI (click, select, type)
2. Google Meet triggers event handler
3. Handler extracts and validates input
4. Business logic processes the action
5. State is updated and persisted
6. UI is rebuilt with new state
7. Updated UI is rendered in Meet sidebar
```

## 🎯 Future Architecture Considerations

### Scalability Enhancements
- **Microservices**: Split into specialized services
- **Caching**: Implement intelligent caching strategies
- **Load Balancing**: Distribute across multiple Apps Script instances

### Integration Opportunities
- **AI/ML Services**: Vertex AI, OpenAI integration
- **Analytics**: Google Analytics, custom dashboards
- **External APIs**: HR systems, interview platforms

### Technology Evolution
- **Modern JavaScript**: ES2022+ features
- **TypeScript**: Type safety and better tooling
- **Testing Framework**: Automated testing infrastructure

---

This architecture is designed to be maintainable, extensible, and performant within the constraints of the Google Apps Script platform while providing a solid foundation for future enhancements.
