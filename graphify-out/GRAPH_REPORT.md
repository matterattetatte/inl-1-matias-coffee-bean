# Graph Report - inl-1-matias-coffee-bean  (2026-07-31)

## Corpus Check
- 25 files · ~6,851 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 256 nodes · 300 edges · 15 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ada5fc08`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 15 edges
2. `🛠️ Fix-It Checklist for a Junior Dev` - 13 edges
3. `scripts` - 11 edges
4. `Block` - 11 edges
5. `Blockchain` - 11 edges
6. `Transaction` - 8 edges
7. `calculateHash()` - 7 edges
8. `Gap Analysis — CoffeeChain Ledger` - 7 edges
9. `☕ CoffeeChain Ledger API` - 7 edges
10. `mineBlock()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `BlockCandidate` --references--> `Transaction`  [EXTRACTED]
  src/blockchain/mining.ts → src/schemas/transaction.schema.ts
- `createApp()` --calls--> `resetBlockchain()`  [EXTRACTED]
  src/app.ts → src/api/index.ts
- `Blockchain` --references--> `Block`  [EXTRACTED]
  src/blockchain/Blockchain.ts → src/blockchain/Block.ts
- `Blockchain` --references--> `Transaction`  [EXTRACTED]
  src/blockchain/Blockchain.ts → src/schemas/transaction.schema.ts
- `mineBlock()` --calls--> `calculateHash()`  [EXTRACTED]
  src/blockchain/mining.ts → src/blockchain/hash.ts

## Import Cycles
- None detected.

## Communities (15 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (44): Core Requirements, 🎯 Definition of Done, Deliverables, Deliverables, Deliverables, Development, 🎓 Final Checklist, GET `/blockchain` (+36 more)

### Community 1 - "Community 1"
Cohesion: 0.11
Nodes (23): content, description, content, description, description, schema, get, application/json (+15 more)

### Community 2 - "Community 2"
Cohesion: 0.19
Nodes (8): Block, Blockchain, calculateHash(), BlockCandidate, mineBlock(), getDifficulty(), Transaction, savedEnv

### Community 3 - "Community 3"
Cohesion: 0.10
Nodes (21): example, minLength, type, batchId, recipient, sender, weightKg, example (+13 more)

### Community 4 - "Community 4"
Cohesion: 0.15
Nodes (12): blockchain, resetBlockchain(), validateTransaction(), document, generator, registry, router, BlockSchema (+4 more)

### Community 5 - "Community 5"
Cohesion: 0.10
Nodes (20): properties, example, type, example, type, $ref, example, type (+12 more)

### Community 6 - "Community 6"
Cohesion: 0.11
Nodes (17): compilerOptions, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, noUnusedLocals, noUnusedParameters (+9 more)

### Community 7 - "Community 7"
Cohesion: 0.12
Nodes (15): author, dependencies, @asteasolutions/zod-to-openapi, cors, dotenv, express, @scalar/express-api-reference, zod (+7 more)

### Community 8 - "Community 8"
Cohesion: 0.15
Nodes (12): required, type, components, parameters, schemas, info, description, title (+4 more)

### Community 9 - "Community 9"
Cohesion: 0.18
Nodes (11): scripts, build, check, coverage, dev, lint, openapi, start (+3 more)

### Community 10 - "Community 10"
Cohesion: 0.18
Nodes (10): 1. Installation, 2. Environment Variables, 3. Running the Server, 🏗️ Architecture & Tech Stack, ☕ CoffeeChain Ledger API, 🚀 Getting Started, 📖 Overview, 📡 REST API Endpoints (+2 more)

### Community 11 - "Community 11"
Cohesion: 0.20
Nodes (10): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+2 more)

### Community 12 - "Community 12"
Cohesion: 0.10
Nodes (20): Bottom line, ❓ Cannot verify from here (submission steps), 🛠️ Fix-It Checklist for a Junior Dev, Gap Analysis — CoffeeChain Ledger, 🟢 Minor / code quality, 🔴 Must fix, Quick reference — red→green commit pairs (for Task 1), 🟡 Should fix (VG polish) (+12 more)

## Knowledge Gaps
- **147 isolated node(s):** `openapi`, `title`, `version`, `description`, `servers` (+142 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `schemas` connect `Community 8` to `Community 3`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `properties` connect `Community 5` to `Community 8`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `openapi`, `title`, `version` to the rest of the system?**
  _147 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.1067193675889328 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `Community 5` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._