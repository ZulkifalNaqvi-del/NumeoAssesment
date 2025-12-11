/**
 * Test Data - Centralized test data for all tests
 * Keeping test data separate from test logic improves maintainability
 */

export const LoginCredentials = {
  valid: {
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
  },
  invalid: {
    username: 'invaliduser',
    password: 'wrongpassword',
  },
  emptyUsername: {
    username: '',
    password: 'SuperSecretPassword!',
  },
  emptyPassword: {
    username: 'tomsmith',
    password: '',
  },
};

export const LoginMessages = {
  success: 'You logged into a secure area!',
  invalidUsername: 'Your username is invalid!',
  invalidPassword: 'Your password is invalid!',
  logoutSuccess: 'You logged out of the secure area!',
};

export const DropdownOptions = {
  option1: { value: '1', text: 'Option 1' },
  option2: { value: '2', text: 'Option 2' },
  defaultText: 'Please select an option',
};

export const AlertMessages = {
  alertResult: 'You successfully clicked an alert',
  confirmAcceptResult: 'You clicked: Ok',
  confirmDismissResult: 'You clicked: Cancel',
  promptResult: (text: string) => `You entered: ${text}`,
  promptCancelResult: 'You entered: null',
};

export const DynamicLoadingMessages = {
  finishText: 'Hello World!',
};

export const DragAndDropLabels = {
  columnA: 'A',
  columnB: 'B',
};

export const TestFiles = {
  sampleTextFile: 'test-files/sample.txt',
};

