# Optimizely Builder

> A **Composable Frontend Platform** that empowers Optimizely users to build pages like Lego blocks—with full design control, zero code, and guaranteed consistency.

## 🎯 Vision

**Build pages like Lego. Control everything. Break nothing.**

Optimizely Builder is a composable frontend platform where:

- ✅ Users control layout, variants, spacing, colors, and typography
- ✅ New sections can be added without developer intervention
- ✅ Consistency and accessibility are enforced by design
- ✅ The codebase remains clean, typed, scalable, and performant

## 🏗️ Architecture

This is a **production-grade monorepo** built with modern best practices:

```
optimizely-builder/
├── apps/
│   └── web/              # Next.js App Router application
├── packages/
│   ├── ui/               # Shared design system components
│   └── config/           # Shared configuration
└── turbo.json            # Turborepo orchestration
```

### Tech Stack

- **Monorepo**: [Turborepo](https://turbo.build/) for build orchestration and caching
- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) with strict type checking
- **Package Manager**: [pnpm](https://pnpm.io/) workspaces
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **UI Components**: Custom design system built with React 19

## ✨ Key Features

### 🧩 Composable Architecture

- **Monorepo structure** for code sharing and coordinated releases
- **Shared UI package** (`@repo/ui`) with strict type safety
- **Workspace dependencies** for seamless package integration

### 🎨 Design System

- **Type-safe components** with variant support
- **Consistent styling** enforced at the component level
- **Accessibility built-in** through component design

### ⚡ Performance

- **Turborepo caching** for lightning-fast builds
- **Incremental TypeScript** compilation
- **Optimized bundle** sizes with tree-shaking

### 🔒 Type Safety

- **Strict TypeScript** configuration across all packages
- **Base config inheritance** for consistency
- **No unchecked indexed access** for safer code

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 10.28.2

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build all packages
pnpm build

# Run type checking
pnpm typecheck

# Run linting
pnpm lint
```

### Development

The monorepo uses Turborepo to orchestrate tasks across workspaces:

- `pnpm dev` - Starts the Next.js dev server
- `pnpm build` - Builds all packages in dependency order
- `pnpm typecheck` - Type checks all packages
- `pnpm lint` - Lints all packages

## 📦 Package Structure

### `apps/web`

Next.js application using the App Router. This is the main entry point for the platform.

**Key Features:**

- App Router with React Server Components
- TypeScript with strict mode
- Tailwind CSS for styling
- Imports from shared UI package

### `packages/ui`

Shared design system component library.

**Key Features:**

- React 19 components
- Type-safe props with variants
- ESM exports for tree-shaking
- Peer dependencies for React

**Usage:**

```tsx
import { Button } from "@repo/ui";

<Button variant="solid">Click me</Button>;
```

### `packages/config`

Shared configuration for the monorepo.

**Key Features:**

- Base ESLint configuration
- Reusable across all packages
- Extensible for package-specific needs

## 🛠️ Development Practices

### TypeScript Configuration

- **Base config** (`tsconfig.base.json`) with strict settings
- **Package-specific configs** extend the base
- **No unchecked indexed access** for safer array/object access
- **Exact optional property types** for precise type checking

### Code Quality

- **ESLint** configured per package
- **Prettier** for code formatting
- **Strict TypeScript** prevents common errors
- **Monorepo-aware** tooling

### Build System

- **Turborepo** for task orchestration
- **Dependency-aware** builds (packages build in correct order)
- **Caching** for faster subsequent builds
- **Parallel execution** where possible

## 🎯 Design Principles

1. **Composability First**: Components are designed to be combined, not duplicated
2. **Type Safety**: Catch errors at compile time, not runtime
3. **Developer Experience**: Fast feedback loops and clear error messages
4. **Maintainability**: Clear structure and consistent patterns
5. **Performance**: Optimized builds and runtime performance

## 📝 Project Status

🚧 **In Active Development**

This project is being built as a composable frontend platform. Current focus:

- Core design system components
- Page builder functionality
- Design constraint enforcement
- Accessibility compliance

## 🤝 Contributing

This is a private project, but the architecture and patterns can serve as a reference for:

- Monorepo setup with Turborepo
- TypeScript configuration in monorepos
- Shared component libraries
- Next.js App Router patterns

## 📄 License

Private project - All rights reserved

---

**Built with ❤️ for composable, maintainable, and scalable frontend development.**
