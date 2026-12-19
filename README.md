# snappy-string-case

> Typed, zero-dependency TypeScript helper library for string case (8870c9).

## Overview

A strongly-typed, tree-shakeable collection of `string-case` helpers (`v1.6.4`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@sam-bailey-builds-io80/snappy-string-case";

const batches = chunk(["prism", "charlie", "alpha"], 2);
const cleaned = compact(["prism", null, "charlie", undefined]);
const tags = unique(["prism", "prism", "alpha"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 sam-bailey-builds-io80
