# API Reference - Interview Helper Add-on

This document provides a comprehensive reference for all functions, data structures, and interfaces in the Interview Helper Add-on.

## 📋 Table of Contents

- [Event Handlers](#event-handlers)
- [UI Building Functions](#ui-building-functions)
- [Business Logic Functions](#business-logic-functions)
- [State Management Functions](#state-management-functions)
- [Utility Functions](#utility-functions)
- [Data Structures](#data-structures)
- [Constants](#constants)

## 🎯 Event Handlers

### `onHomepage(e)`
Entry point for the add-on when loaded in Google Meet.

**Parameters:**
- `e` (Object): Event object from Google Workspace Add-ons

**Returns:**
- `Card`: Built card for the home interface

**Example:**
```javascript
// Called automatically by Google Meet
const card = onHomepage(eventObject);
```

### `handleSetupSubmit(e)`
Handles role and round selection form submissions.

**Parameters:**
- `e` (Object): Event object containing form inputs

**Returns:**
- `Card`: Updated card with new suggestions

**Form Fields:**
- `role`: Selected interview role
- `round`: Selected interview round

**Example:**
```javascript
// Triggered when user selects role/round
const updatedCard = handleSetupSubmit({
  commonEventObject: {
    formInputs: {
      role: { stringInputs: { value: ['developer'] } },
      round: { stringInputs: { value: ['coding'] } }
    }
  }
});
```

### `handleAddCustomQuestion(e)`
Processes custom question additions.

**Parameters:**
- `e` (Object): Event object with custom question text

**Returns:**
- `Card`: Updated card with new custom question

**Form Fields:**
- `customQuestion`: Text of the custom question

### `handleAskQuestion(e)`
Moves a question from suggestions to asked questions.

**Parameters:**
- `e` (Object): Event object with question ID parameter

**Returns:**
- `Card`: Updated card showing the asked question

**Parameters:**
- `qid`: Question ID to ask

### `handleRateQuestion(e)`
Records a rating for an asked question.

**Parameters:**
- `e` (Object): Event object with rating parameters

**Returns:**
- `Card`: Updated card with rating applied

**Parameters:**
- `qid`: Question ID to rate
- `rating`: Rating value ('strong', 'mixed', 'weak')

### `handleSaveNotes(e)`
Saves notes for an asked question.

**Parameters:**
- `e` (Object): Event object with notes form data

**Returns:**
- `Card`: Updated card with saved notes

**Form Fields:**
- `notes`: Note text to save
- `notes_qid`: Question ID (hidden field)

### `handleSuggestNext(e)`
Suggests and activates the next optimal question.

**Parameters:**
- `e` (Object): Event object (unused)

**Returns:**
- `Card`: Updated card with next suggested question

## 🎨 UI Building Functions

### `buildHomeCard_(state)`
Constructs the main interface card.

**Parameters:**
- `state` (InterviewState): Current application state

**Returns:**
- `Card`: Complete UI card for the add-on

**Sections Built:**
- Header with title and subtitle
- Setup section (role/round dropdowns)
- Suggestions section (available questions)
- Custom questions section
- Active question section (if applicable)

**Example:**
```javascript
const state = getState_();
const card = buildHomeCard_(state);
```

## 🧠 Business Logic Functions

### `generateSuggestionsFromBank_(role, round)`
Generates question suggestions from the built-in question bank.

**Parameters:**
- `role` (string): Interview role ('developer', 'pm', 'designer', 'data-scientist')
- `round` (string): Interview round ('problem-solving', 'system-design', 'behavioral', 'coding')

**Returns:**
- `Array<Question>`: Array of question objects

**Example:**
```javascript
const questions = generateSuggestionsFromBank_('developer', 'coding');
// Returns: [
//   { id: 'uuid1', text: 'Question text', source: 'bank', category: 'data_structures' },
//   ...
// ]
```

### `suggestNext_(state)`
Determines the next optimal question to ask based on interview progress.

**Parameters:**
- `state` (InterviewState): Current interview state

**Returns:**
- `Question | null`: Next suggested question or null if none available

**Algorithm:**
1. If last rating was weak/mixed, suggest follow-up from same category
2. Otherwise, return next pending question in order

**Example:**
```javascript
const nextQuestion = suggestNext_(currentState);
if (nextQuestion) {
  console.log('Suggest:', nextQuestion.text);
}
```

### `guessCategory_(state, qid)`
Attempts to determine the category of a question by ID.

**Parameters:**
- `state` (InterviewState): Current state
- `qid` (string): Question ID

**Returns:**
- `string`: Category name or 'general' if not found

### `generateAIQuestions_(state)`
Placeholder for future AI-powered question generation.

**Parameters:**
- `state` (InterviewState): Current interview context

**Returns:**
- `Array<Question>`: Empty array (placeholder implementation)

**Future Implementation:**
```javascript
// Future integration with AI services
function generateAIQuestions_(state) {
  const context = {
    role: state.role,
    round: state.round,
    previousQuestions: state.asked.map(q => q.text),
    ratings: state.asked.map(q => q.rating)
  };
  
  // Call to Vertex AI or OpenAI
  return aiService.generateQuestions(context);
}
```

## 💾 State Management Functions

### `getState_()`
Retrieves the current user state from persistent storage.

**Returns:**
- `InterviewState`: Current state or default state if none exists

**Error Handling:**
- Returns default state if JSON parsing fails
- Sanitizes state structure to ensure required fields

**Example:**
```javascript
const currentState = getState_();
console.log('Current role:', currentState.role);
```

### `saveState_(state)`
Persists the interview state to user properties.

**Parameters:**
- `state` (InterviewState): State object to save

**Returns:**
- `void`

**Storage:**
- Uses PropertiesService.getUserProperties()
- Stores as JSON string under USER_STATE_KEY

**Example:**
```javascript
const updatedState = { ...currentState, role: 'developer' };
saveState_(updatedState);
```

### `defaultState_()`
Creates a new default state object.

**Returns:**
- `InterviewState`: Fresh state with empty values

**Default Values:**
```javascript
{
  role: '',
  round: '',
  suggestions: [],
  pending: [],
  asked: [],
  activeQuestionId: ''
}
```

## 🛠️ Utility Functions

### `getStringInput_(formInputs, fieldName)`
Extracts string value from Google Workspace form inputs.

**Parameters:**
- `formInputs` (Object): Form inputs from event object
- `fieldName` (string): Name of the form field

**Returns:**
- `string`: Extracted string value or empty string

**Example:**
```javascript
const role = getStringInput_(e.commonEventObject.formInputs, 'role');
```

## 📊 Data Structures

### `InterviewState`
Main application state object.

```typescript
interface InterviewState {
  role: string;                    // Selected role
  round: string;                   // Selected round
  suggestions: Question[];         // Available questions
  pending: string[];              // IDs of unasked questions
  asked: AskedQuestion[];         // Questions that have been asked
  activeQuestionId: string;       // Currently active question ID
}
```

### `Question`
Represents a question in the system.

```typescript
interface Question {
  id: string;                     // Unique identifier (UUID)
  text: string;                   // Question content
  source: 'bank' | 'custom';     // Source of the question
  category: string;               // Question category
}
```

### `AskedQuestion`
Represents a question that has been asked with metadata.

```typescript
interface AskedQuestion {
  id: string;                     // Question ID
  text: string;                   // Question content
  rating: 'strong' | 'mixed' | 'weak' | ''; // Performance rating
  notes: string;                  // Interviewer notes
  ts: number;                     // Timestamp when asked
}
```

### `RoleOption`
Configuration for interview roles.

```typescript
interface RoleOption {
  value: string;                  // Internal value
  label: string;                  // Display label
}
```

### `RoundOption`
Configuration for interview rounds.

```typescript
interface RoundOption {
  value: string;                  // Internal value
  label: string;                  // Display label
}
```

## 📚 Constants

### `USER_STATE_KEY`
```javascript
const USER_STATE_KEY = 'IH_STATE_V1';
```
Key used for storing user state in PropertiesService.

### `ROLES`
```javascript
const ROLES = [
  { value: 'developer', label: 'Developer' },
  { value: 'pm', label: 'Product Manager' },
  { value: 'designer', label: 'Designer' },
  { value: 'data-scientist', label: 'Data Scientist' }
];
```
Available interview roles.

### `ROUNDS`
```javascript
const ROUNDS = [
  { value: 'problem-solving', label: 'Problem Solving' },
  { value: 'system-design', label: 'System Design' },
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'coding', label: 'Coding' }
];
```
Available interview rounds.

### `QUESTION_BANK`
Hierarchical structure containing pre-built questions organized by role → round → category → questions.

```javascript
const QUESTION_BANK = {
  [role]: {
    [round]: {
      [category]: string[]  // Array of question texts
    }
  }
};
```

**Structure Example:**
```javascript
{
  developer: {
    coding: {
      data_structures: [
        'Given a stream of numbers, design a data structure to get median in O(log n).',
        'Implement LRU cache and explain complexity trade-offs.'
      ],
      correctness: [
        'How do you approach writing tests for tricky edge cases?',
        'Debug an intermittent failure: how do you narrow it down?'
      ]
    }
  }
}
```

## 🔧 Error Handling Patterns

### Standard Error Handler
```javascript
function safeExecute_(operation, fallback) {
  try {
    return operation();
  } catch (error) {
    console.error('Operation failed:', error);
    return fallback;
  }
}
```

### State Recovery
```javascript
function recoverState_() {
  try {
    return getState_();
  } catch (error) {
    console.error('State recovery failed:', error);
    return defaultState_();
  }
}
```

## 📈 Performance Considerations

### Function Complexity
- **O(1)**: State get/set operations
- **O(n)**: Question generation (n = questions in category)
- **O(n)**: UI building (n = number of UI elements)
- **O(n)**: Suggestion algorithm (n = pending questions)

### Memory Usage
- **State Size**: ~1-10KB per interview session
- **Question Bank**: ~5KB static data
- **UI Objects**: ~2-5KB per card render

### Optimization Tips
```javascript
// Cache expensive operations
const memoizedQuestions = {};
function getCachedQuestions_(role, round) {
  const key = `${role}-${round}`;
  if (!memoizedQuestions[key]) {
    memoizedQuestions[key] = generateSuggestionsFromBank_(role, round);
  }
  return memoizedQuestions[key];
}
```

## 🔍 Debugging Helpers

### State Inspector
```javascript
function inspectState_() {
  const state = getState_();
  console.log('=== STATE INSPECTION ===');
  console.log('Role:', state.role);
  console.log('Round:', state.round);
  console.log('Suggestions:', state.suggestions.length);
  console.log('Pending:', state.pending.length);
  console.log('Asked:', state.asked.length);
  console.log('Active:', state.activeQuestionId);
}
```

### Question Bank Validator
```javascript
function validateQuestionBank_() {
  Object.keys(QUESTION_BANK).forEach(role => {
    Object.keys(QUESTION_BANK[role]).forEach(round => {
      Object.keys(QUESTION_BANK[role][round]).forEach(category => {
        const questions = QUESTION_BANK[role][round][category];
        console.log(`${role}.${round}.${category}: ${questions.length} questions`);
      });
    });
  });
}
```

---

This API reference provides complete documentation for all public and private functions in the Interview Helper Add-on. For implementation examples and usage patterns, refer to the main [README.md](../README.md) and [DEVELOPMENT.md](../DEVELOPMENT.md) files.
