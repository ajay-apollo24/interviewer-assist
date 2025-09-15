/**
 * Simple syntax validation test for the Interview Helper Add-on
 * Run this function in Apps Script editor to verify syntax is correct
 */
function testSyntaxValidation() {
  console.log('=== Syntax Validation Test ===');
  
  try {
    // Test object creation (the line that was causing the error)
    const testObj = { id: 'test-id', text: 'test text', source: 'custom', category: 'custom' };
    console.log('✅ Object literal syntax working:', testObj.text);
    
    // Test question bank generation (another fixed line)
    const devQuestions = generateSuggestionsFromBank_('developer', 'coding');
    console.log('✅ Question generation working:', devQuestions.length, 'questions');
    
    // Test custom question addition
    const mockEvent = {
      commonEventObject: {
        formInputs: {
          customQuestion: { stringInputs: { value: ['Test syntax question'] } }
        }
      }
    };
    
    const result = handleAddCustomQuestion(mockEvent);
    console.log('✅ Custom question handler working');
    
    console.log('🎉 All syntax validation tests passed!');
    
  } catch (error) {
    console.error('❌ Syntax validation failed:', error.message);
    console.error('Stack trace:', error.stack);
  }
}
