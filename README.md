# Langgraph-Toolkit Docs

This repository contains the multilingual documentation site for **Langgraph-Toolkit**. The site explains the API-first, type-safe, resource-oriented graph runtime and its backend adapters for Express, Fastify, NestJS, and StruxJS.

The display name is **Langgraph-Toolkit**. Package identifiers such as `@langgraph-toolkit/core`, `@langgraph-toolkit/mcp`, and `@langgraph/adapter-*` remain unchanged because they are technical npm identifiers.

## Run locally

```bash
pnpm install
pnpm dev
```

## Validate a release candidate

```bash
pnpm run check
pnpm run build
```

## Documentation routes

The site includes localized pages for Installation, Providers, Guides, Explain, Examples, and Learning. The Learning area contains framework-specific database-chat courses with explicit module routes and next-lesson navigation. Reader-facing narrative is translated into English, Vietnamese, Chinese, Japanese, and Russian. Technical identifiers, API names, code, and academic terminology remain canonical.

## Design and contribution notes

The visual system follows the Signal Archive direction documented in `ideas.md`. Shared primitives live in `client/src/components/docs`, localized copy is typed in `client/src/lib/docsCopy.ts`, and route composition is centralized in `client/src/App.tsx`.
