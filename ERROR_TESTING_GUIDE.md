# Error Handling Test Guide

This guide provides test scenarios to verify the enhanced error handling functionality in the SevaSetu Frontend application.

## Prerequisites
1. Backend service running on `http://localhost:8081`
2. Frontend application running on `http://localhost:4201`

## Test Scenarios

### 1. Field Validation Testing

#### Test 1.1: Required Field Validation
**Steps:**
1. Open `http://localhost:4201` in browser
2. Navigate to Quiz Form
3. Leave "Quiz Code" field empty
4. Click "Generate Report"

**Expected Result:**
- Red border around Quiz Code field
- Error message: "Quiz Code is required"
- Form submission blocked

#### Test 1.2: Field Length Validation
**Steps:**
1. Enter "ab" in Quiz Code field (too short)
2. Click "Generate Report"

**Expected Result:**
- Error message: "Quiz code must be at least 3 characters"

**Steps:**
1. Enter a very long string (>50 chars) in Quiz Code field
2. Click "Generate Report"

**Expected Result:**
- Error message: "Quiz code cannot exceed 50 characters"

#### Test 1.3: Numeric Validation
**Steps:**
1. Enter "-5" in Total Marks field
2. Click "Generate Report"

**Expected Result:**
- Error message: "Total marks must be at least 1"

**Steps:**
1. Enter "2000" in Total Marks field
2. Click "Generate Report"

**Expected Result:**
- Error message: "Total marks cannot exceed 1000"

### 2. Connection Testing

#### Test 2.1: Successful Connection Test
**Steps:**
1. Fill valid data in all required fields:
   - Quiz Date: "2025-11-26"
   - Quiz Code: "TEST123"
   - Quiz Name: "Test Quiz"
   - Total Marks: "100"
2. Click "Test Connection"

**Expected Result:**
- Green success message: "Connection successful! Your data is valid and ready for report generation."
- Message disappears after 5 seconds

#### Test 2.2: Invalid Data Test
**Steps:**
1. Enter invalid quiz code: "XX"
2. Click "Test Connection"

**Expected Result:**
- Red error message with validation details
- Field-specific errors if applicable

### 3. Backend Error Handling

#### Test 3.1: Server Validation Errors
**Steps:**
1. Ensure backend is running
2. Enter data that triggers backend validation
3. Click "Generate Report"

**Expected Result:**
- Structured error message with:
  - Error header with icon
  - Main error message
  - Field-specific errors (if any)
  - Hint message in yellow box

#### Test 3.2: Network Connection Errors
**Steps:**
1. Stop the backend server
2. Fill valid form data
3. Click "Generate Report"

**Expected Result:**
- Error message: "Unable to connect to server. Please check your internet connection."
- No field-specific errors

#### Test 3.3: Invalid JSON Response
**Steps:**
1. Modify backend to return invalid JSON (for testing)
2. Submit valid form data

**Expected Result:**
- Error message: "Invalid server response format."

### 4. Success Flow Testing

#### Test 4.1: Successful Report Generation
**Steps:**
1. Ensure backend is running and healthy
2. Fill valid data:
   - Quiz Code: "valid-code" (must exist in system)
   - Total Marks: "10"
   - Other fields as needed
3. Click "Generate Report"

**Expected Result:**
- Loading spinner appears
- Button shows "Generating..."
- On success: Green message "Report generated successfully and download started!"
- ZIP file download begins
- Form resets after 3 seconds
- Success message disappears

### 5. User Experience Testing

#### Test 5.1: Responsive Error Display
**Steps:**
1. Resize browser window to mobile size
2. Trigger various error scenarios

**Expected Result:**
- Error messages adapt to mobile layout
- Buttons stack vertically on small screens
- All content remains readable and accessible

#### Test 5.2: Loading States
**Steps:**
1. Click "Test Connection" or "Generate Report"
2. Observe button state during API call

**Expected Result:**
- Button becomes disabled
- Spinner animation appears
- Button text changes to "Testing..." or "Generating..."
- Can't submit multiple requests

#### Test 5.3: Form Reset Functionality
**Steps:**
1. Fill form with data
2. Successfully generate report

**Expected Result:**
- Form fields clear after successful operation
- No error messages remain
- Form returns to initial clean state

### 6. Edge Cases Testing

#### Test 6.1: Concurrent Requests
**Steps:**
1. Fill valid form data
2. Click "Generate Report"
3. Quickly click again

**Expected Result:**
- Only one request processes
- Button remains disabled during operation
- No duplicate downloads or errors

#### Test 6.2: Long Error Messages
**Steps:**
1. Trigger error with very long error message

**Expected Result:**
- Error container scrollable if needed
- Message remains readable
- UI doesn't break

#### Test 6.3: Multiple Field Errors
**Steps:**
1. Leave required fields empty
2. Enter invalid data in other fields
3. Submit form

**Expected Result:**
- All field errors display simultaneously
- Each field shows specific error
- Global error message summarizes issues

## Debugging Tips

### Browser Developer Tools
1. Open F12 Developer Tools
2. Check Console tab for error logs
3. Check Network tab for API request/response details

### Error Message Debugging
1. Server errors logged with full context
2. Client validation errors show immediately
3. Network errors provide connection guidance

### API Response Inspection
1. Check Network tab for exact API responses
2. Verify error response structure matches expected format
3. Look for proper HTTP status codes

## Common Issues and Solutions

### Issue: Errors not displaying
**Solution:** Check console for JavaScript errors, verify service imports

### Issue: Form validation not working
**Solution:** Ensure FormBuilder properly configured, check validation rules

### Issue: API errors not formatted properly
**Solution:** Verify ErrorHandlerService is correctly extracting error fields

### Issue: Success messages not showing
**Solution:** Check if success response handling is implemented correctly

## Test Data Examples

### Valid Test Data
```json
{
  "quizCode": "QUIZ-2025-001",
  "totalMarks": 50,
  "adminNameNumber": "John Doe",
  "quizName": "Angular Basics Quiz",
  "quizDate": "2025-11-26"
}
```

### Invalid Test Data (for validation testing)
```json
{
  "quizCode": "AB", // Too short
  "totalMarks": -5, // Invalid range
  "adminNameNumber": "Very long admin name that exceeds the maximum allowed character limit for this field which should trigger validation error", // Too long
  "quizName": "", // Empty optional field (should be fine)
  "quizDate": "" // Empty optional field (should be fine)
}
```

## Success Criteria

✅ All validation errors display clearly
✅ Network errors provide helpful guidance  
✅ Success messages confirm operations
✅ Loading states prevent duplicate submissions
✅ Form resets after successful operations
✅ Responsive design works on mobile
✅ Error messages include helpful hints
✅ Field-specific errors highlight problematic inputs
✅ Connection testing works independently of report generation
✅ No console errors during normal operation