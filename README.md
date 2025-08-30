# DevBubble 🫧

> **⚠️ INITIAL RELEASE - v0.1.0**  
> Basic widget only. No debugging functionality yet. API will change significantly.

**DevBubble is a development-only debugging overlay widget** that displays logs, errors, and debug information in a beautiful, user-friendly interface during development.

**🎯 Core Philosophy:** DevBubble is a **display layer** - your application detects issues, DevBubble makes them beautiful and accessible.

## 🚧 Current Status (v0.1.0)

- ✅ Basic floating bubble widget (emoji + alert on click)
- ✅ Configurable positioning 
- ✅ TypeScript + ES/UMD builds
- ❌ **Missing:** Logging API, real interface, debugging features

## 🎯 Next Version (v0.2.0)

### Planned Minimal API
```typescript
import { init, error, warn, log } from 'devbubble';

init({ enabled: true, position: 'bottom-right' });

// Simple usage
error('Email validation failed');

// With rich context
error('Database connection failed', {
  description: 'Could not connect after 3 retries',
  database: 'users',
  retryCount: 3
});

warn('Deprecated method used', {
  description: 'This will be removed in v2.0.0',
  method: 'oldFunction()'
});

log('User action completed', {
  description: 'Form submitted successfully',
  action: 'form-submit',
  userId: 'user-123'
});
```

### Planned Interface
- **Expandable bubble** - click to see logs
- **Categorized list** - colors by type (error/warn/log)  
- **Rich context** - expandable objects
- **Timestamps** - when each event occurred

## 🎯 Installation

```bash
npm install devbubble
# or
yarn add devbubble
# or
pnpm add devbubble
```

## 🚀 Quick Start

### Vanilla JavaScript/TypeScript

```javascript
import { init } from 'devbubble';

// Initialize with default settings (bottom-right position)
init();

// Or with custom configuration
init({ 
  position: 'top-left',
  enabled: process.env.NODE_ENV === 'development'
});
```

### Configuration Options

```typescript
interface DevBubbleConfig {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  enabled?: boolean;
}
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
pnpm storybook    # Start Storybook development server
pnpm build        # Build library for production
pnpm dev          # Start Vite development server
```

## 🎯 How It Works

```typescript
// 1. Your app detects a problem
if (!email.includes('@')) {
  
  // 2. Report to DevBubble with clear summary
  devBubble.error('Email validation failed', { 
    description: 'Email must contain @ symbol',
    field: 'email',
    value: email,
    component: 'UserForm' 
  });
  
  // 3. DevBubble displays it visually
  // (bubble shows red dot, panel shows structured info when clicked)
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
- [x] **v0.1.0**: Basic widget + positioning *(current)*
- [ ] **v0.2.0**: Essential API (`error()`, `warn()`, `log()`) + expandable panel
- [ ] **v0.3.0**: Filtering, search and better context formatting
- [ ] **v0.4.0**: Themes, advanced configuration
- [ ] **v1.0.0**: Stable API + comprehensive documentation

### Pending Decisions for v0.2.0
- Auto-removal strategy for production
- In-memory log limits
- Optional `console.*` interception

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
