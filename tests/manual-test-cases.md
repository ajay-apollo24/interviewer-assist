# Manual Test Cases - Interview Helper Add-on

This document contains detailed manual test cases for comprehensive testing of the Interview Helper Add-on functionality.

## 🧪 Test Environment Setup

### Prerequisites
- Google account with Apps Script access
- Google Meet access
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Interview Helper Add-on deployed as test deployment

### Test Data Preparation
```javascript
// Sample custom questions for testing
const TEST_CUSTOM_QUESTIONS = [
  "Describe your approach to handling technical debt.",
  "How do you prioritize features when resources are limited?",
  "Walk me through your debugging process for production issues.",
  "What's your experience with microservices architecture?"
];

// Test notes samples
const TEST_NOTES = [
  "Candidate showed strong understanding of algorithms",
  "Good communication but struggled with edge cases",
  "Excellent problem-solving approach, methodical thinking",
  "Needs improvement in system design fundamentals"
];
```

## 📋 Test Case Categories

### TC-001: Initial Load and Setup
### TC-002: Role and Round Selection
### TC-003: Question Management
### TC-004: Interview Flow
### TC-005: Rating and Notes
### TC-006: State Persistence
### TC-007: Error Handling
### TC-008: Edge Cases
### TC-009: Performance Testing
### TC-010: Cross-browser Compatibility

---

## TC-001: Initial Load and Setup

### TC-001-01: First Time User Load
**Objective:** Verify add-on loads correctly for new users

**Steps:**
1. Open Google Meet in browser
2. Start a new meeting
3. Click add-ons button (puzzle piece icon) in sidebar
4. Select "Interview Helper" from list

**Expected Results:**
- ✅ Add-on loads without errors
- ✅ Header shows "Interview Helper" with subtitle
- ✅ Setup section displays with empty role/round dropdowns
- ✅ Suggestions section shows "Select a role and round to get suggestions"
- ✅ Custom questions section is visible
- ✅ No active question section visible

**Pass Criteria:** All expected results achieved
**Priority:** High

### TC-001-02: Add-on Permissions
**Objective:** Verify OAuth permissions are requested correctly

**Steps:**
1. First-time installation of add-on
2. Observe permission request dialog

**Expected Results:**
- ✅ Only requests minimal required permissions
- ✅ Permission dialog clearly explains access needs
- ✅ User can grant permissions successfully

**Pass Criteria:** Permissions granted without issues
**Priority:** High

---

## TC-002: Role and Round Selection

### TC-002-01: Role Selection
**Objective:** Test role dropdown functionality

**Steps:**
1. Load add-on in Google Meet
2. Click on Role dropdown
3. Verify all options are present
4. Select "Developer"
5. Observe interface changes

**Expected Results:**
- ✅ Dropdown contains: Developer, Product Manager, Designer, Data Scientist
- ✅ Selection updates immediately
- ✅ Selected value persists in dropdown
- ✅ Interface updates to reflect selection

**Pass Criteria:** All roles selectable and persistent
**Priority:** High

### TC-002-02: Round Selection
**Objective:** Test round dropdown functionality

**Steps:**
1. With role selected, click Round dropdown
2. Verify all options are present
3. Select "Coding"
4. Observe suggestions generation

**Expected Results:**
- ✅ Dropdown contains: Problem Solving, System Design, Behavioral, Coding
- ✅ Selection triggers suggestions generation
- ✅ Suggestions section populates with relevant questions
- ✅ Questions show appropriate categories

**Pass Criteria:** Round selection generates appropriate questions
**Priority:** High

### TC-002-03: Role-Round Combinations
**Objective:** Test all valid role-round combinations

**Test Matrix:**
| Role | Round | Expected Categories |
|------|-------|-------------------|
| Developer | Problem Solving | fundamentals, tradeoffs |
| Developer | System Design | requirements, scaling |
| Developer | Coding | data_structures, correctness |
| Developer | Behavioral | collaboration, ownership |
| PM | Problem Solving | framing, execution |
| PM | Behavioral | stakeholders, decisions |

**Steps:**
1. For each combination in matrix:
2. Select role and round
3. Verify questions appear
4. Check question categories match expected

**Expected Results:**
- ✅ Each combination generates appropriate questions
- ✅ Categories match expected values
- ✅ Questions are relevant to role-round combination

**Pass Criteria:** All combinations work correctly
**Priority:** Medium

---

## TC-003: Question Management

### TC-003-01: Bank Question Display
**Objective:** Verify question bank questions display correctly

**Steps:**
1. Select Developer → Coding
2. Examine generated questions
3. Verify question format and content

**Expected Results:**
- ✅ Questions are clearly readable
- ✅ Each question has category label
- ✅ "Ask" button present for each question
- ✅ Questions wrap text appropriately
- ✅ No duplicate questions shown

**Pass Criteria:** All questions display properly formatted
**Priority:** High

### TC-003-02: Custom Question Addition
**Objective:** Test adding custom questions

**Steps:**
1. In "Add Custom" section, enter test question
2. Click "Add" button
3. Verify question appears in suggestions
4. Add multiple custom questions

**Expected Results:**
- ✅ Custom question appears in suggestions list
- ✅ Shows "custom" label
- ✅ Has "Ask" button like bank questions
- ✅ Multiple custom questions can be added
- ✅ Custom questions persist in session

**Pass Criteria:** Custom questions work identically to bank questions
**Priority:** High

### TC-003-03: Empty Custom Question Handling
**Objective:** Test behavior with empty custom question input

**Steps:**
1. Leave custom question field empty
2. Click "Add" button
3. Enter only whitespace
4. Click "Add" button

**Expected Results:**
- ✅ Empty input does not create question
- ✅ Whitespace-only input does not create question
- ✅ No error messages displayed
- ✅ Interface remains stable

**Pass Criteria:** Empty inputs handled gracefully
**Priority:** Medium

---

## TC-004: Interview Flow

### TC-004-01: Asking Questions
**Objective:** Test the question asking workflow

**Steps:**
1. Select role and round to generate questions
2. Click "Ask" button on first question
3. Observe interface changes
4. Verify question moves to active section

**Expected Results:**
- ✅ Question disappears from suggestions list
- ✅ "Notes & Rating" section appears
- ✅ Asked question displays in active section
- ✅ Rating buttons appear (Strong, Mixed, Weak)
- ✅ Notes text area appears

**Pass Criteria:** Question successfully moves to active state
**Priority:** High

### TC-004-02: Multiple Question Flow
**Objective:** Test asking multiple questions in sequence

**Steps:**
1. Ask first question and rate it
2. Click "Suggest Next" button
3. Verify next question is suggested
4. Ask the suggested question
5. Repeat for 3-4 questions

**Expected Results:**
- ✅ Each question moves through the flow correctly
- ✅ Previous questions remain in asked history
- ✅ Next suggestions are contextually appropriate
- ✅ State updates correctly between questions

**Pass Criteria:** Multiple questions flow smoothly
**Priority:** High

### TC-004-03: Question Suggestion Algorithm
**Objective:** Test the smart suggestion logic

**Steps:**
1. Ask a question and rate it as "Weak"
2. Click "Suggest Next"
3. Verify if follow-up from same category is suggested
4. Ask a question and rate it as "Strong"
5. Click "Suggest Next"
6. Verify next pending question is suggested

**Expected Results:**
- ✅ Weak ratings trigger same-category follow-ups when available
- ✅ Strong ratings proceed to next pending question
- ✅ Algorithm handles edge cases (no follow-ups available)
- ✅ Suggestions are logical and helpful

**Pass Criteria:** Suggestion algorithm works as designed
**Priority:** Medium

---

## TC-005: Rating and Notes

### TC-005-01: Rating System
**Objective:** Test question rating functionality

**Steps:**
1. Ask a question
2. Click "Strong" rating button
3. Verify visual feedback
4. Click "Mixed" rating button
5. Verify rating change
6. Save and reload add-on
7. Verify rating persistence

**Expected Results:**
- ✅ Rating buttons show visual feedback (✓ checkmark)
- ✅ Only one rating can be selected at a time
- ✅ Rating changes update immediately
- ✅ Ratings persist across sessions

**Pass Criteria:** Rating system works reliably
**Priority:** High

### TC-005-02: Notes Functionality
**Objective:** Test notes capture and persistence

**Steps:**
1. Ask a question
2. Enter detailed notes in text area
3. Click "Save Notes" button
4. Add more text to notes
5. Save again
6. Refresh add-on
7. Verify notes persistence

**Expected Results:**
- ✅ Notes text area accepts multi-line input
- ✅ "Save Notes" button saves content
- ✅ Notes can be updated multiple times
- ✅ Notes persist across add-on refreshes
- ✅ Notes are associated with correct question

**Pass Criteria:** Notes system works reliably
**Priority:** High

### TC-005-03: Long Notes Handling
**Objective:** Test behavior with very long notes

**Steps:**
1. Ask a question
2. Enter notes with 2000+ characters
3. Save notes
4. Verify handling of long content

**Expected Results:**
- ✅ Long notes are accepted and saved
- ✅ UI remains responsive with long content
- ✅ Text area scrolls appropriately
- ✅ No truncation of content

**Pass Criteria:** Long notes handled gracefully
**Priority:** Low

---

## TC-006: State Persistence

### TC-006-01: Session Persistence
**Objective:** Test state persistence across add-on reloads

**Steps:**
1. Select role and round
2. Ask 2-3 questions with ratings and notes
3. Add a custom question
4. Refresh the add-on (close and reopen)
5. Verify all state is restored

**Expected Results:**
- ✅ Role and round selections restored
- ✅ Asked questions with ratings/notes restored
- ✅ Custom questions restored
- ✅ Pending questions list restored
- ✅ Active question state restored

**Pass Criteria:** Complete state persistence works
**Priority:** High

### TC-006-02: Cross-Session Persistence
**Objective:** Test state persistence across Meet sessions

**Steps:**
1. Complete partial interview in one Meet session
2. End the Meet session
3. Start new Meet session
4. Open add-on
5. Verify state restoration

**Expected Results:**
- ✅ Previous interview state is restored
- ✅ Can continue from where left off
- ✅ All data intact across sessions

**Pass Criteria:** State persists across Meet sessions
**Priority:** Medium

---

## TC-007: Error Handling

### TC-007-01: Network Interruption
**Objective:** Test behavior during network issues

**Steps:**
1. Start interview session
2. Simulate network interruption (disconnect WiFi)
3. Try to interact with add-on
4. Restore network connection
5. Verify recovery

**Expected Results:**
- ✅ Add-on handles network errors gracefully
- ✅ No data loss during interruption
- ✅ Functionality restored when network returns
- ✅ User receives appropriate feedback

**Pass Criteria:** Graceful handling of network issues
**Priority:** Medium

### TC-007-02: Invalid State Recovery
**Objective:** Test recovery from corrupted state

**Steps:**
1. Use Apps Script editor to corrupt user state
2. Open add-on in Meet
3. Verify recovery behavior

**Expected Results:**
- ✅ Add-on detects invalid state
- ✅ Falls back to default state
- ✅ User can continue normally
- ✅ No crashes or errors

**Pass Criteria:** Robust error recovery
**Priority:** Low

---

## TC-008: Edge Cases

### TC-008-01: Rapid Button Clicking
**Objective:** Test behavior with rapid user interactions

**Steps:**
1. Rapidly click "Ask" buttons on multiple questions
2. Rapidly click rating buttons
3. Rapidly click "Suggest Next" button

**Expected Results:**
- ✅ No duplicate actions processed
- ✅ UI remains stable
- ✅ State consistency maintained
- ✅ No JavaScript errors

**Pass Criteria:** Stable behavior under rapid interactions
**Priority:** Medium

### TC-008-02: Special Characters in Custom Questions
**Objective:** Test handling of special characters

**Steps:**
1. Add custom questions with special characters:
   - Unicode characters: "How do you handle émojis 🚀?"
   - HTML characters: "What about <script> tags?"
   - Long strings: 500+ character question

**Expected Results:**
- ✅ Special characters display correctly
- ✅ HTML characters are escaped/sanitized
- ✅ Long questions wrap appropriately
- ✅ No security vulnerabilities

**Pass Criteria:** Safe handling of all input types
**Priority:** Medium

### TC-008-03: Maximum Data Limits
**Objective:** Test behavior at data limits

**Steps:**
1. Add maximum number of custom questions (50+)
2. Ask all available questions
3. Add maximum length notes to each question
4. Verify performance and stability

**Expected Results:**
- ✅ Performance remains acceptable
- ✅ No memory issues
- ✅ UI remains responsive
- ✅ Data integrity maintained

**Pass Criteria:** Stable performance at limits
**Priority:** Low

---

## TC-009: Performance Testing

### TC-009-01: Load Time Testing
**Objective:** Measure add-on load performance

**Steps:**
1. Clear browser cache
2. Open Google Meet
3. Time add-on initial load
4. Measure subsequent interactions

**Expected Results:**
- ✅ Initial load < 3 seconds
- ✅ Interactions respond < 1 second
- ✅ UI updates smoothly
- ✅ No noticeable lag

**Pass Criteria:** Performance meets targets
**Priority:** Medium

### TC-009-02: Memory Usage
**Objective:** Monitor memory consumption

**Steps:**
1. Open browser developer tools
2. Monitor memory usage during extended session
3. Perform all major operations
4. Check for memory leaks

**Expected Results:**
- ✅ Memory usage remains stable
- ✅ No significant memory leaks
- ✅ Garbage collection works properly

**Pass Criteria:** Stable memory usage
**Priority:** Low

---

## TC-010: Cross-browser Compatibility

### TC-010-01: Browser Testing Matrix
**Objective:** Test across different browsers

**Test Matrix:**
| Browser | Version | OS | Status |
|---------|---------|----|----|
| Chrome | Latest | Windows | ✅ |
| Chrome | Latest | macOS | ✅ |
| Firefox | Latest | Windows | ✅ |
| Safari | Latest | macOS | ✅ |
| Edge | Latest | Windows | ✅ |

**Steps:**
1. For each browser/OS combination:
2. Complete full interview workflow
3. Test all major features
4. Note any browser-specific issues

**Expected Results:**
- ✅ Consistent behavior across browsers
- ✅ UI renders correctly in all browsers
- ✅ All functionality works as expected

**Pass Criteria:** Full compatibility across target browsers
**Priority:** Medium

---

## 📊 Test Execution Template

### Test Session Information
```
Date: ___________
Tester: ___________
Environment: ___________
Add-on Version: ___________
Browser: ___________
```

### Test Results Summary
```
Total Test Cases: ___
Passed: ___
Failed: ___
Skipped: ___
Pass Rate: ___%
```

### Issues Found
```
Issue #1:
- Description: 
- Severity: High/Medium/Low
- Steps to Reproduce:
- Expected vs Actual:
- Status: Open/Fixed/Deferred

Issue #2:
...
```

### Overall Assessment
```
[ ] Ready for Production
[ ] Needs Minor Fixes
[ ] Needs Major Fixes
[ ] Not Ready

Comments:
```

---

## 🔄 Regression Test Suite

### Quick Smoke Test (15 minutes)
1. TC-001-01: Initial load
2. TC-002-01: Role selection
3. TC-002-02: Round selection
4. TC-004-01: Ask question
5. TC-005-01: Rate question
6. TC-005-02: Save notes

### Full Regression Test (2 hours)
- Execute all test cases
- Document all results
- Report critical issues immediately

### Pre-release Test (4 hours)
- Full regression test
- Performance testing
- Cross-browser testing
- Edge case testing
- User acceptance testing

---

This manual testing guide ensures comprehensive coverage of all Interview Helper Add-on functionality. Execute these tests before any production deployment or major release.
