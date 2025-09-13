# Testing Guide - Interview Helper Add-on

This guide provides comprehensive testing procedures for the Google Meet Interview Helper Add-on.

## 🧪 Testing Overview

The add-on requires testing in multiple environments:
1. **Apps Script Editor** - Code functionality and UI rendering
2. **Google Meet** - Real-world integration testing
3. **Manual Testing** - User experience and edge cases

## 📋 Pre-Testing Setup

### 1. Development Environment Setup

```bash
# Clone and navigate to project
git clone <repository-url>
cd interview-helper

# Verify project structure
ls -la src/meet-interview-addon/
```

### 2. Apps Script Project Setup

**Option A: Apps Script Web Editor (Recommended for testing)**

1. Go to [script.google.com](https://script.google.com)
2. Create a new project
3. Replace default code with contents of `src/meet-interview-addon/Code.gs`
4. Open Project Settings → Show "appsscript.json" manifest file
5. Replace manifest with contents of `src/meet-interview-addon/appsscript.json`
6. Save the project

**Option B: Using clasp (Advanced)**

```bash
# Install clasp globally
npm install -g @google/clasp

# Login to Google account
clasp login

# Create new project
cd src/meet-interview-addon
clasp create --type standalone --title "Interview Helper"

# Push code
clasp push
```

## 🔧 Unit Testing (Apps Script Editor)

### 1. Test State Management Functions

```javascript
// Test in Apps Script editor console
function testStateManagement() {
  // Test default state
  const defaultState = defaultState_();
  console.log('Default state:', defaultState);
  
  // Test save and retrieve
  const testState = {
    role: 'developer',
    round: 'coding',
    suggestions: [],
    pending: [],
    asked: [],
    activeQuestionId: ''
  };
  
  saveState_(testState);
  const retrieved = getState_();
  console.log('Retrieved state:', retrieved);
  
  // Verify state persistence
  console.log('State matches:', JSON.stringify(testState) === JSON.stringify(retrieved));
}

// Run the test
testStateManagement();
```

### 2. Test Question Generation

```javascript
function testQuestionGeneration() {
  // Test question bank access
  const devCoding = generateSuggestionsFromBank_('developer', 'coding');
  console.log('Developer coding questions:', devCoding);
  
  const pmBehavioral = generateSuggestionsFromBank_('pm', 'behavioral');
  console.log('PM behavioral questions:', pmBehavioral);
  
  // Test invalid inputs
  const invalid = generateSuggestionsFromBank_('invalid', 'invalid');
  console.log('Invalid role/round:', invalid);
}

testQuestionGeneration();
```

### 3. Test Suggestion Logic

```javascript
function testSuggestionLogic() {
  const testState = {
    role: 'developer',
    round: 'coding',
    suggestions: [
      { id: '1', text: 'Question 1', category: 'data_structures', source: 'bank' },
      { id: '2', text: 'Question 2', category: 'correctness', source: 'bank' }
    ],
    pending: ['1', '2'],
    asked: [],
    activeQuestionId: ''
  };
  
  // Test next suggestion
  const next = suggestNext_(testState);
  console.log('Next suggestion:', next);
  
  // Test with rating-based logic
  testState.asked = [
    { id: '1', text: 'Question 1', rating: 'weak', notes: 'Test notes', ts: Date.now() }
  ];
  testState.pending = ['2'];
  
  const nextAfterWeak = suggestNext_(testState);
  console.log('Next after weak rating:', nextAfterWeak);
}

testSuggestionLogic();
```

## 🎯 Integration Testing (Google Meet)

### 1. Deploy Test Add-on

1. In Apps Script editor, go to **Deploy** → **Test deployments**
2. Click **Install** next to "Google Workspace Add-on"
3. Grant necessary permissions
4. Note the deployment ID

### 2. Test in Google Meet

#### Setup Phase Testing

1. **Start a Google Meet**
   - Go to [meet.google.com](https://meet.google.com)
   - Start a new meeting
   - Click the add-ons button (puzzle piece icon) in the sidebar
   - Select "Interview Helper"

2. **Test Initial Load**
   - ✅ Add-on loads without errors
   - ✅ Header displays "Interview Helper"
   - ✅ Setup section shows role and round dropdowns
   - ✅ Suggestions section shows "Select a role and round" message

3. **Test Role Selection**
   - ✅ Role dropdown contains: Developer, Product Manager, Designer, Data Scientist
   - ✅ Selecting a role updates the interface
   - ✅ State persists when refreshing the add-on

4. **Test Round Selection**
   - ✅ Round dropdown contains: Problem Solving, System Design, Behavioral, Coding
   - ✅ Selecting both role and round generates suggestions
   - ✅ Questions appear in the suggestions section

#### Question Management Testing

5. **Test Question Suggestions**
   - ✅ Questions are relevant to selected role/round combination
   - ✅ Each question has an "Ask" button
   - ✅ Questions show category labels (e.g., "fundamentals", "scaling")

6. **Test Asking Questions**
   - ✅ Clicking "Ask" moves question to active section
   - ✅ Question disappears from suggestions list
   - ✅ Notes & Rating section appears with the asked question

7. **Test Custom Questions**
   - ✅ Can add custom questions in the text area
   - ✅ Custom questions appear with "custom" label
   - ✅ Custom questions can be asked like bank questions

#### Rating and Notes Testing

8. **Test Rating System**
   - ✅ Rating buttons appear: Strong, Mixed, Weak
   - ✅ Clicking a rating button shows checkmark (✓)
   - ✅ Only one rating can be selected at a time
   - ✅ Rating persists when saving

9. **Test Notes Functionality**
   - ✅ Notes text area accepts multi-line input
   - ✅ "Save Notes" button saves content
   - ✅ Notes persist between add-on refreshes
   - ✅ Notes are associated with correct question

10. **Test Next Question Suggestions**
    - ✅ "Suggest Next →" button appears after asking a question
    - ✅ Clicking suggests appropriate next question
    - ✅ Logic considers previous ratings (weak/mixed ratings suggest follow-ups)

## 📊 Test Scenarios

### Scenario 1: Complete Developer Coding Interview

```
1. Select Role: Developer
2. Select Round: Coding
3. Ask first data_structures question
4. Rate as "Weak"
5. Add notes: "Struggled with heap implementation"
6. Click "Suggest Next"
7. Verify: Next question is from same category or related
8. Ask custom question: "Explain time complexity of your solution"
9. Rate as "Strong"
10. Complete interview flow
```

### Scenario 2: PM Behavioral Interview

```
1. Select Role: Product Manager  
2. Select Round: Behavioral
3. Ask stakeholder management question
4. Rate as "Mixed"
5. Add detailed notes about response
6. Ask follow-up from same category
7. Add custom situational question
8. Test state persistence by refreshing add-on
```

### Scenario 3: Edge Cases

```
1. Test with no role/round selected
2. Test with empty custom question
3. Test rapid clicking of buttons
4. Test very long notes (>1000 characters)
5. Test special characters in custom questions
6. Test add-on behavior when Meet connection is poor
```

## 🐛 Common Issues and Troubleshooting

### Issue: Add-on doesn't appear in Meet
**Solution:**
- Verify deployment is active in Apps Script
- Check that manifest includes Meet add-on configuration
- Ensure you're using the same Google account for both

### Issue: Questions don't load
**Solution:**
- Check browser console for JavaScript errors
- Verify QUESTION_BANK data structure is valid
- Test question generation functions in Apps Script editor

### Issue: State doesn't persist
**Solution:**
- Verify PropertiesService permissions
- Check JSON serialization/deserialization
- Test state functions independently

### Issue: UI elements don't respond
**Solution:**
- Check CardService syntax in build functions
- Verify action handlers are properly named
- Test individual UI components

## ✅ Testing Checklist

### Pre-deployment Testing
- [ ] All unit tests pass in Apps Script editor
- [ ] Question bank data is complete and valid
- [ ] State management functions work correctly
- [ ] UI renders without errors

### Integration Testing
- [ ] Add-on loads in Google Meet
- [ ] All dropdowns populate correctly
- [ ] Question flow works end-to-end
- [ ] Rating and notes functionality works
- [ ] Custom questions can be added and used
- [ ] State persists across sessions

### User Experience Testing
- [ ] Interface is intuitive and responsive
- [ ] Error handling works gracefully
- [ ] Performance is acceptable in Meet environment
- [ ] All text is readable and properly formatted

### Edge Case Testing
- [ ] Invalid inputs handled gracefully
- [ ] Network interruptions don't break functionality
- [ ] Large amounts of data don't cause issues
- [ ] Concurrent usage scenarios work

## 📈 Performance Testing

### Load Testing
```javascript
function performanceTest() {
  const start = Date.now();
  
  // Test large state operations
  const largeState = defaultState_();
  largeState.suggestions = generateSuggestionsFromBank_('developer', 'coding');
  largeState.asked = Array(50).fill().map((_, i) => ({
    id: `test-${i}`,
    text: `Test question ${i}`,
    rating: 'mixed',
    notes: 'Test notes '.repeat(100),
    ts: Date.now()
  }));
  
  saveState_(largeState);
  const retrieved = getState_();
  
  const end = Date.now();
  console.log(`Performance test completed in ${end - start}ms`);
  console.log(`State size: ${JSON.stringify(retrieved).length} characters`);
}
```

### Memory Usage
- Monitor Apps Script execution time limits
- Test with maximum realistic data volumes
- Verify garbage collection doesn't cause issues

## 📝 Test Documentation

### Test Results Template
```markdown
## Test Session: [Date]
**Tester:** [Name]
**Environment:** [Browser, OS, Meet version]
**Add-on Version:** [Version/Commit]

### Results:
- Setup Phase: ✅/❌
- Question Management: ✅/❌  
- Rating/Notes: ✅/❌
- Edge Cases: ✅/❌

### Issues Found:
1. [Description] - [Severity] - [Status]

### Notes:
[Additional observations]
```

## 🔄 Continuous Testing

### Automated Checks
- Set up Apps Script triggers for periodic state validation
- Monitor add-on usage analytics if available
- Create health check functions for critical paths

### Regression Testing
- Test after any code changes
- Verify backward compatibility with existing user states
- Test across different Google Workspace environments

---

**Next Steps:** After completing testing, proceed to [DEVELOPMENT.md](DEVELOPMENT.md) for deployment guidelines.
