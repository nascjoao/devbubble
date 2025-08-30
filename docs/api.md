# DevBubble API Reference

> **🚧 Planned for v0.2.0**  
> This API is currently being designed and may change.

## Installation

```bash
npm install devbubble
# or
pnpm add devbubble
```

## Quick Start

```typescript
import { init, error, warn, log } from 'devbubble';

// Initialize DevBubble
init({
  enabled: process.env.NODE_ENV === 'development',
  position: 'bottom-right'
});

// Simple usage
error('Email validation failed');

// With additional context
error('Database connection failed', { 
  description: 'Could not connect to users database after 3 retries',
  database: 'users',
  retryCount: 3,
  error: 'ECONNREFUSED'
});
```

## How Logs Are Displayed

When you call `error()`, `warn()`, or `log()`, DevBubble will:

1. **Update the bubble** - Shows a red dot for errors, orange for warnings
2. **Store the log entry** - Keeps it in memory with timestamp
3. **Display in panel** - When user clicks the bubble, shows expandable list

### Visual Example

```typescript
// Your code
error('Email validation failed', {
  description: 'Email must contain @ symbol and valid domain',
  field: 'email',
  value: 'invalid-email',
  rule: 'email-format'
});
```

**Results in DevBubble panel:**
```
🔴 Email validation failed                12:34:56
   📝 Email must contain @ symbol and valid domain
   ▼ Data:
     field: "email"
     value: "invalid-email" 
     rule: "email-format"
```

## Core API

### `init(config?: DevBubbleConfig)`

Initialize DevBubble. Call this once in your app entry point.

```typescript
init({
  enabled: true,           // Show DevBubble
  position: 'bottom-right', // Bubble position
  maxLogs: 100            // Max logs to keep (planned)
});
```

**Configuration:**
```typescript
interface DevBubbleConfig {
  enabled?: boolean;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  maxLogs?: number; // Planned for v0.3.0
}
```

### `error(summary: string, data?: Record<string, any>)`

Display a critical error with high visual priority.

```typescript
// Simple error
error('Database connection failed');

// With context and description
error('User validation failed', {
  description: 'Email format is invalid and password is too short',
  email: 'invalid-email',
  passwordLength: 3,
  requiredLength: 8
});

// With stack trace (automatically formatted)
error('Unexpected runtime error', {
  description: 'Caught exception during payment processing',
  stack: error.stack,
  paymentId: 'pay-123',
  amount: 99.99
});
```

**Visual result:** Red dot on bubble, red entry in panel

### `warn(summary: string, data?: Record<string, any>)`

Display a warning that needs attention but isn't critical.

```typescript
warn('Deprecated API usage', {
  description: 'This method will be removed in v2.0.0',
  method: 'getUserData()',
  useInstead: 'fetchUser()',
  deprecatedIn: 'v1.5.0'
});
```

**Visual result:** Orange dot on bubble, yellow entry in panel

### `log(summary: string, data?: Record<string, any>)`

Display general information for debugging.

```typescript
log('User action completed', {
  description: 'User successfully submitted the registration form',
  action: 'form-submit',
  userId: 'user-123',
  formData: { email: 'user@example.com', name: 'John Doe' }
});
```

**Visual result:** Blue dot on bubble, blue entry in panel

### `clear()`

Clear all logs from the display and memory.

```typescript
clear(); // Panel becomes empty
```

### `destroy()`

Completely remove DevBubble from the DOM.

```typescript
destroy(); // DevBubble disappears entirely
```

## Panel Interface (v0.2.0)

When user clicks the bubble, they see:

```
📋 DevBubble (3 logs)                    [Clear] [X]
═══════════════════════════════════════════════════
🔴 Email validation failed               12:34:56
   📝 Email must contain @ symbol and valid domain
   ▼ Data:
     field: "email"
     value: "invalid@email"

⚠️ Deprecated method used                12:33:45  
   📝 This method will be removed in v2.0.0
   ▼ Data:
     method: "oldFunction()"
     useInstead: "newFunction()"

🔵 User logged in                        12:30:12
   📝 User successfully authenticated
   ▼ Data: 
     userId: "user-123"
     timestamp: 1693123456789
```

### Special Fields

DevBubble recognizes these special fields in data and formats them nicely:

- **`description`** - Shows as a subtitle with 📝 icon
- **`stack`** - Shows as collapsible stack trace with 📋 icon
- **All other fields** - Shows under "Data" section

## Usage Patterns

### Library Integration

```typescript
// Inside your validation library
export function validateEmail(email: string) {
  if (!email.includes('@')) {
    // Report the issue to DevBubble
    devBubble.error('Invalid email format', {
      description: 'Email must contain @ symbol',
      library: 'my-validator',
      field: 'email', 
      value: email,
      suggestion: 'Use format: user@domain.com'
    });
    return false;
  }
  return true;
}
```

### React Integration

```typescript
// In a React component
function UserForm() {
  const handleSubmit = (data) => {
    try {
      validateUser(data);
    } catch (error) {
      devBubble.error('Form validation failed', {
        description: 'Multiple validation errors occurred',
        formData: data,
        stack: error.stack,
        component: 'UserForm'
      });
    }
  };
}
```

### Development Debugging

```typescript
// Replace console.log during development
const debugLog = process.env.NODE_ENV === 'development' 
  ? (summary, data) => devBubble.log(`[DEBUG] ${summary}`, data)
  : () => {}; // No-op in production

function processPayment(amount, currency) {
  debugLog('Processing payment', { 
    description: 'Starting payment flow with Stripe',
    amount, 
    currency, 
    timestamp: Date.now() 
  });
  
  // ... payment logic
}
```

## Environment Handling

DevBubble automatically becomes a no-op when disabled:

```typescript
// Option 1: Guard at import time
if (process.env.NODE_ENV === 'development') {
  const { error } = await import('devbubble');
  error('Something happened', { userId: '123' });
}

// Option 2: Let DevBubble handle it (recommended)
import { init, error } from 'devbubble';

init({ enabled: process.env.NODE_ENV === 'development' });
error('Something happened', { userId: '123' }); // No-op if disabled
```

## Best Practices

1. **Use clear summaries** - First parameter should be scannable and meaningful
2. **Add descriptions for complex issues** - Use `description` field for detailed explanations  
3. **Include relevant context** - Add field names, values, component info in data
4. **Use appropriate log levels** - `error` for critical issues, `warn` for deprecations, `log` for info
5. **Keep data serializable** - Avoid functions, circular references, large objects
6. **Include stack traces for errors** - Add `stack: error.stack` when catching exceptions

## TypeScript Support

Full TypeScript definitions included:

```typescript
declare function error(summary: string, data?: Record<string, any>): void;
declare function warn(summary: string, data?: Record<string, any>): void;  
declare function log(summary: string, data?: Record<string, any>): void;
declare function clear(): void;
declare function destroy(): void;
declare function init(config?: DevBubbleConfig): void;

// Special recognized fields in data (all optional)
interface RecognizedDataFields {
  description?: string; // Shows as subtitle
  stack?: string;       // Shows as collapsible stack trace
  [key: string]: any;   // Any other fields
}
```
