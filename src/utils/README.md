# Test Utilities - Interview Helper Add-on

This directory contains test functions and utilities for debugging and validating the Interview Helper Add-on.

## 📁 Files

- **`test-functions.gs`** - Comprehensive test suite for all add-on functionality
- **`syntax-test.gs`** - Simple syntax validation test
- **`README.md`** - This documentation file

## 🧪 How to Use Tests

### Option 1: Apps Script Web Editor

1. **Copy test functions to your Apps Script project:**
   - Open your Interview Helper project at [script.google.com](https://script.google.com)
   - Create a new file called "Tests"
   - Copy the contents of `test-functions.gs` into this file

2. **Run tests:**
   - Select the function you want to run from the dropdown
   - Click the "Run" button
   - Check the execution log for results

### Option 2: Individual Test Functions

You can run specific tests by calling these functions:

- **`testSyntaxCompatibility()`** - Tests ES6 compatibility fixes
- **`testStateManagement()`** - Tests state save/load functionality  
- **`testQuestionBank()`** - Tests question generation
- **`testSetupSubmit()`** - Tests role/round selection
- **`testCustomQuestion()`** - Tests custom question addition
- **`runAllTests()`** - Runs all tests in sequence

## 🔧 Test Functions Reference

### testSyntaxCompatibility()
Tests the syntax fixes we made:
- Object literal syntax (fixed line 116 error)
- Array methods with traditional functions
- Find/filter/map operations

**Expected Output:**
```
=== Testing Syntax Compatibility ===
✅ Object literal syntax working
✅ Array methods with traditional functions working
✅ Find method working: 3
✅ All syntax compatibility tests passed!
```

### testStateManagement()
Tests the core state management system:
- Default state creation
- State persistence
- Array initialization

**Expected Output:**
```
=== Testing State Management ===
✅ Default state created
Default suggestions is array: true
Default pending is array: true
Default asked is array: true
✅ State save/retrieve test passed
Retrieved suggestions is array: true
```

### testQuestionBank()
Tests question generation from the built-in bank:
- Valid role/round combinations
- Invalid combinations (graceful handling)
- Array return types

**Expected Output:**
```
=== Testing Question Bank ===
✅ Developer coding questions generated
Count: 4
Is array: true
✅ PM behavioral questions generated
Count: 4
✅ Invalid role/round handled gracefully
Invalid count: 0
Invalid is array: true
```

### testSetupSubmit()
Tests the role/round selection that was causing the original error:
- Mock event handling
- State updates
- Question generation

**Expected Output:**
```
=== Testing Setup Submit ===
✅ Setup submit test passed
Result type: object
State role: developer
State round: coding
Suggestions count: 4
Pending count: 4
```

### testCustomQuestion()
Tests custom question addition:
- Form input processing
- Array safety checks
- State persistence

**Expected Output:**
```
=== Testing Custom Question ===
✅ Custom question test passed
Total suggestions: 5
Custom questions: 1
```

## 🚨 Troubleshooting

### If tests fail:

1. **Syntax Errors:** Make sure you've copied the latest version of `Code.gs` with all arrow functions converted
2. **Permission Errors:** Ensure the add-on has proper OAuth permissions
3. **State Errors:** Try clearing user properties: `PropertiesService.getUserProperties().deleteAll()`

### Common Issues:

- **Arrow function errors:** All `=>` should be converted to `function() {}`
- **Shorthand property errors:** All `{ text }` should be `{ text: text }`
- **Missing functions:** Ensure all functions from `Code.gs` are present

## 📊 Test Results Interpretation

### ✅ All tests pass:
Your add-on is ready for deployment to Google Meet

### ❌ Some tests fail:
1. Check the error messages in the execution log
2. Verify all syntax fixes are applied
3. Ensure all required functions are present
4. Check OAuth permissions

## 🔄 Running Tests Before Deployment

Always run these tests before deploying:

```javascript
// Quick validation
testSyntaxCompatibility();

// Full test suite  
runAllTests();
```

This ensures your add-on will work correctly in the Google Meet environment.
