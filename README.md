# DevBubble 🫧

> **⚠️ INITIAL RELEASE - v0.1.0**  
> Basic widget only. No debugging functionality yet. API will change significantly.

A lightweight development debugging overlay widget for web applications, inspired by Next.js development error overlay.

## 🚧 Current Status

DevBubble v0.1.0 is an **initial release** with basic infrastructure:

- ✅ Basic floating bubble widget (displays emoji, shows alert on click)
- ✅ Configurable positioning (top-left, top-right, bottom-left, bottom-right)
- ✅ TypeScript support with full type declarations
- ✅ ES modules and UMD build formats
- ✅ Clean initialization API with `init()` function
- ❌ **Missing:** Actual debugging/logging functionality
- ❌ **Missing:** Log display interface
- ❌ **Missing:** Real developer tools features

**What it currently does:** Shows a floating bubble emoji that displays an alert when clicked. That's it - but the foundation is ready for real features!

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

## 📖 Roadmap

- [x] **v0.1.0**: Basic floating bubble widget with positioning (current release)
- [ ] **v0.2.0**: Logging API methods (info, warn, error, debug)
- [ ] **v0.3.0**: Expandable log panel interface
- [ ] **v0.4.0**: React wrapper component and hooks
- [ ] **v0.5.0**: Advanced features and customization options
- [ ] **v1.0.0**: Stable API with comprehensive documentation

## 🤝 Contributing

This project is in active collaborative development. If you're interested in contributing:

1. Check the current issues and discussions
2. Fork the repository
3. Create a feature branch
4. Make your changes with tests
5. Submit a pull request

## 📄 License

MIT © [nascjoao](https://github.com/nascjoao)

---

**Note:** This library is designed for development environments. Make sure to disable it in production builds.
