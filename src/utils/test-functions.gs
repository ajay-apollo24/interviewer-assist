/**
 * Test functions for debugging the Interview Helper Add-on
 * These functions can be run in the Apps Script editor to test functionality
 */

/**
 * Test the setup submit functionality that was causing the error
 */
function testSetupSubmit() {
  console.log('=== Testing Setup Submit ===');
  
  // Test with valid role and round
  const mockEvent = {
    commonEventObject: {
      formInputs: {
        role: { stringInputs: { value: ['developer'] } },
        round: { stringInputs: { value: ['coding'] } }
      }
    }
  };
  
  try {
    const result = handleSetupSubmit(mockEvent);
    console.log('✅ Setup submit test passed');
    console.log('Result type:', typeof result);
    
    // Check the state
    const state = getState_();
    console.log('State role:', state.role);
    console.log('State round:', state.round);
    console.log('Suggestions count:', state.suggestions.length);
    console.log('Pending count:', state.pending.length);
    
  } catch (error) {
    console.error('❌ Setup submit test failed:', error);
  }
}

/**
 * Test custom question addition
 */
function testCustomQuestion() {
  console.log('=== Testing Custom Question ===');
  
  const mockEvent = {
    commonEventObject: {
      formInputs: {
        customQuestion: { stringInputs: { value: ['Test custom question?'] } }
      }
    }
  };
  
  try {
    const result = handleAddCustomQuestion(mockEvent);
    console.log('✅ Custom question test passed');
    
    const state = getState_();
    console.log('Total suggestions:', state.suggestions.length);
    console.log('Custom questions:', state.suggestions.filter(function(q) { return q.source === 'custom'; }).length);
    
  } catch (error) {
    console.error('❌ Custom question test failed:', error);
  }
}

/**
 * Test state management
 */
function testStateManagement() {
  console.log('=== Testing State Management ===');
  
  try {
    // Test getting default state
    const defaultState = defaultState_();
    console.log('✅ Default state created');
    console.log('Default suggestions is array:', Array.isArray(defaultState.suggestions));
    console.log('Default pending is array:', Array.isArray(defaultState.pending));
    console.log('Default asked is array:', Array.isArray(defaultState.asked));
    
    // Test saving and retrieving state
    saveState_(defaultState);
    const retrievedState = getState_();
    console.log('✅ State save/retrieve test passed');
    console.log('Retrieved suggestions is array:', Array.isArray(retrievedState.suggestions));
    
  } catch (error) {
    console.error('❌ State management test failed:', error);
  }
}

/**
 * Test question bank generation
 */
function testQuestionBank() {
  console.log('=== Testing Question Bank ===');
  
  try {
    const devCodingQuestions = generateSuggestionsFromBank_('developer', 'coding');
    console.log('✅ Developer coding questions generated');
    console.log('Count:', devCodingQuestions.length);
    console.log('Is array:', Array.isArray(devCodingQuestions));
    
    const pmBehavioralQuestions = generateSuggestionsFromBank_('pm', 'behavioral');
    console.log('✅ PM behavioral questions generated');
    console.log('Count:', pmBehavioralQuestions.length);
    
    // Test invalid combination
    const invalidQuestions = generateSuggestionsFromBank_('invalid', 'invalid');
    console.log('✅ Invalid role/round handled gracefully');
    console.log('Invalid count:', invalidQuestions.length);
    console.log('Invalid is array:', Array.isArray(invalidQuestions));
    
  } catch (error) {
    console.error('❌ Question bank test failed:', error);
  }
}

/**
 * Test syntax compatibility specifically
 */
function testSyntaxCompatibility() {
  console.log('=== Testing Syntax Compatibility ===');
  
  try {
    // Test object literal syntax (was causing line 116 error)
    const testObj = { id: 'test', text: 'test', source: 'custom', category: 'test' };
    console.log('✅ Object literal syntax working');
    
    // Test array methods with traditional functions
    const testArray = [1, 2, 3, 4, 5];
    const filtered = testArray.filter(function(n) { return n > 3; });
    const mapped = testArray.map(function(n) { return n * 2; });
    console.log('✅ Array methods with traditional functions working');
    
    // Test find method
    const found = testArray.find(function(n) { return n === 3; });
    console.log('✅ Find method working:', found);
    
    console.log('✅ All syntax compatibility tests passed!');
    
  } catch (error) {
    console.error('❌ Syntax compatibility test failed:', error);
  }
}

/**
 * Run all tests
 */
function runAllTests() {
  console.log('🧪 Running all Interview Helper tests...\n');
  
  testSyntaxCompatibility();
  console.log('');
  
  testStateManagement();
  console.log('');
  
  testQuestionBank();
  console.log('');
  
  testSetupSubmit();
  console.log('');
  
  testCustomQuestion();
  console.log('');
  
  console.log('🎉 All tests completed!');
}
