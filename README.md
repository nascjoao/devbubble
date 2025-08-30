# DevBubble 🫧

> **🎉 CURRENT RELEASE - v0.2.0**  
> Logging API implemented! Visual feedback working. Ready for development use.

**DevBubble is a development-only debugging overlay widget** that displays logs, errors, and debug information in a beautiful, user-friendly interface during development.

**🎯 Core Philosophy:** DevBubble is a **display layer** - your application detects issues, DevBubble makes them beautiful and accessible.

## ✅ Current Status (v0.2.0)

- ✅ **Logging API** - `error()`, `warn()`, `log()`, `clear()`, `getLogs()`
- ✅ **Visual feedback** - Bubble changes color based on log severity
- ✅ **Smart storage** - FIFO system with automatic cleanup
- ✅ **TypeScript + ES/UMD builds** - Full type safety
- ✅ **Comprehensive tests** - 50 tests covering all functionality
- ❌ **Missing:** Panel UI for viewing logs (coming in v0.3.0)

## 🚀 Current API (v0.2.0 - Implemented!)

### Available Now
```typescript
import { error, warn, log, clear, getLogs } from 'devbubble';

// Simple usage
error('Email validation failed');
warn('Deprecated API used');
log('User logged in', { userId: 123 });

// With rich context
error('Database connection failed', {
  description: 'Could not connect after 3 retries',
  database: 'users',
  retryCount: 3
});

// Clear logs when needed
clear();

// Get all stored logs
const logs = getLogs(); // Returns LogEntry[]
```

### Visual States
- 🔴 **Red bubble** - Errors present  
- 🟡 **Yellow bubble** - Warnings (no errors)
- 🔵 **Blue bubble** - Info logs only
- ⚪ **Gray bubble** - No logs

## 🎯 Installation

```bash
npm install devbubble
# or
yarn add devbubble
# or
pnpm add devbubble
```

## 🚀 Quick Start

```typescript
import { error, warn, log, clear, getLogs } from 'devbubble';

// The bubble appears automatically when you log something
error('Email validation failed');
warn('Deprecated API used');
log('User logged in', { userId: 123 });
```

## 🎨 Development

This project uses:
- **pnpm** for package management
- **Vite** for building and development
- **TypeScript** for type safety
- **Storybook** for component development

### Setup

```bash
git clone https://github.com/nascjoao/devbubble
cd devbubble
pnpm install
```

### Development Scripts

```bash
pnpm dev          # Start Vite development server
pnpm build        # Build library for production
pnpm test         # Run tests with coverage
pnpm test:run     # Run tests once
pnpm storybook    # Start Storybook development server
```

## 🎯 How It Works

```typescript
import { error } from 'devbubble';

// 1. Your app detects a problem
if (!email.includes('@')) {
  
  // 2. Report to DevBubble with clear summary
  error('Email validation failed', { 
    description: 'Email must contain @ symbol',
    field: 'email',
    value: email,
    component: 'UserForm' 
  });
  
  // 3. DevBubble displays it visually
  // (bubble appears and turns red to indicate errors)
}
```

**Responsibility split:**
- **Your app:** Detects issues, validates data, decides what to report
- **DevBubble:** Receives, formats and displays information beautifully

## 📚 Documentation

- **[Architecture](ARCHITECTURE.md)** - Core principles and design philosophy
- **[Contributing](CONTRIBUTING.md)** - How to contribute to the project  
- **[API Reference](docs/api.md)** - Detailed API documentation *(planned for v0.2.0)*

## 📖 Roadmap

### Next Versions
- [x] **v0.1.0**: Basic widget + positioning *(completed)*
- [x] **v0.2.0**: Essential API (`error()`, `warn()`, `log()`) + visual feedback *(completed)*
- [ ] **v0.3.0**: Expandable panel UI + filtering and search
- [ ] **v0.4.0**: Themes, advanced configuration, positioning
- [ ] **v1.0.0**: Stable API + comprehensive documentation

### Current Implementation Details (v0.2.0)
- ✅ FIFO storage with 100 log limit (automatic cleanup)
- ✅ Safe serialization (handles circular references)
- ✅ Visual severity indication (red/yellow/blue/gray states)
- ✅ Full TypeScript support with proper types

## 🤝 Contributing

This project is in active collaborative development! Please read our [Contributing Guide](CONTRIBUTING.md) to understand the project scope and development workflow.

**Quick Start:**
1. Read [ARCHITECTURE.md](ARCHITECTURE.md) to understand the design principles
2. Check the [current issues](https://github.com/nascjoao/devbubble/issues)
3. Fork, create a feature branch, and submit a PR

## 📄 License

MIT © [nascjoao](https://github.com/nascjoao)

---

**Note:** This library is designed for development environments. Make sure to disable it in production builds.
