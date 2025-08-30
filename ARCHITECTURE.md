# DevBubble Architecture

## Core Philosophy

DevBubble is a **display-only debugging overlay** for development environments. It receives log data from applications and presents it in a beautiful, non-intrusive interface.

**Key Principle:** DevBubble displays information - it doesn't detect or validate it.

## Responsibility Split

### Your Application/Library
- Detect issues and problems
- Validate data and business logic  
- Decide what to report and when
- Call DevBubble methods with context

### DevBubble
- Receive log/error data via API
- Format and display information visually
- Provide UI controls (filter, clear, expand)
- Handle environment detection (dev/prod)

## Basic Flow

```
App Logic → Detects Issue → devBubble.error() → Visual Display
```

## Design Principles

1. **Development-only** - No impact on production
2. **Framework-agnostic** - Works with any JavaScript environment  
3. **Non-intrusive** - Floating overlay that doesn't break layouts
4. **Simple API** - Minimal learning curve
5. **Rich context** - Accept any serializable data for debugging

## Current Implementation (v0.1.0)

- Basic floating bubble widget
- Position configuration
- TypeScript support
- Clean initialization API

## Planned Architecture (v0.2.0)

- Core logging API (`error`, `warn`, `log`)
- Expandable log panel interface
- In-memory log storage with cleanup
- Environment-aware behavior
