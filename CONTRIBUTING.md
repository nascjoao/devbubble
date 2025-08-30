# Contributing to DevBubble

## Project Scope

DevBubble is a **display layer** for development debugging. Please understand this scope before contributing:

**✅ In Scope:**
- UI/UX improvements for log display
- Performance optimizations  
- New log formatting options
- Configuration and customization
- Accessibility improvements

**❌ Out of Scope:**
- Automatic error detection
- Business logic validation
- Framework-specific integrations in core
- Production logging features

## Development Setup

```bash
# Install dependencies
pnpm install

# Run Storybook
pnpm storybook

# Build for production
pnpm build
```

## API Guidelines

### Method Signatures
```typescript
// Follow this pattern
devBubble.methodName(summary: string, data?: Record<string, any>)
```

### Context Objects
Provide meaningful, serializable context:
```typescript
// ✅ Good
devBubble.error('Validation failed', {
  description: 'Email format is invalid',
  field: 'email',
  value: 'invalid@email.com',
  rule: 'email-format'
});

// ❌ Avoid
devBubble.error('Error', { stuff: complexObject });
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Add tests for new functionality
5. Update documentation if needed
6. Submit a pull request

## Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add log filtering
fix: memory leak in storage
docs: update API examples
style: fix linting issues
```

## Questions?

- Check existing [GitHub Issues](https://github.com/nascjoao/devbubble/issues)
- Read the [Architecture](ARCHITECTURE.md) doc
- Create a new issue with your question
