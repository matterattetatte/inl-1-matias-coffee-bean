# ☕ CoffeeChain Ledger API

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Express v5](https://img.shields.io/badge/express-5.1-lightgrey.svg)](https://expressjs.com/)
[![Vitest](https://img.shields.io/badge/testing-vitest-orange.svg)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> A decentralized logistics ledger and Proof-of-Work REST API built with **Node.js**, **Express**, **TypeScript**, and **TDD** to secure and track Fair Trade coffee supply chains.

---

## 📖 Overview

In the global coffee trade, independent farmers, roasters, and cafes often struggle with trusting a single centralized distributor to accurately manage **"Fair Trade"** certification and logistics data. Opportunists frequently attempt to slip uncertified beans into the supply chain and forge shipment logs.

**CoffeeChain Ledger** solves this by establishing a decentralized, immutable blockchain ledger. Every time a coffee batch moves from a farm to a processor or roastery, a transaction is recorded, validated through Zod schemas, and securely anchored to an immutable Proof-of-Work blockchain.

---

## 🏗️ Architecture & Tech Stack

- **Runtime:** Node.js (with ES Modules & TypeScript)
- **Framework:** Express.js v5
- **Cryptography:** Node.js built-in `crypto` module (SHA-256)
- **Validation:** Zod schemas & custom validation middleware
- **Testing:** Vitest & Supertest (Unit & Integration tests)
- **Documentation:** OpenAPI 3.0 / Scalar API Reference UI
- **Codebase map:** graphify knowledge graph (see [Knowledge Graph](#-codebase-knowledge-graph-graphify))

---

## 📁 Project Structure

```
src/
├── api/index.ts                  # Shared Blockchain instance + reset factory
├── app.ts                        # Express app factory (middleware, docs, routes)
├── blockchain/
│   ├── Block.ts                  # Block model + SHA-256 hash computation
│   ├── Blockchain.ts             # Chain, pending pool, mining, integrity check
│   ├── hash.ts                   # SHA-256 hashing via Node crypto
│   └── mining.ts                 # Proof-of-Work nonce loop
├── config/difficulty.ts          # Difficulty from env (1 in test, 2/3 in prod)
├── middleware/validate.ts        # Zod validation middleware
├── openapi/generate.ts           # OpenAPI spec generator
├── routes/blockchain.routes.ts   # GET /blockchain, POST /transactions, POST /mine
├── schemas/transaction.schema.ts # Zod Transaction schema
└── server.ts                     # Entry point
tests/
├── integration/api.test.ts       # Supertest integration + E2E workflow
└── unit/                         # hash, mining, blockchain, difficulty tests
```

---

## 🚀 Getting Started

### 1. Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd inl-1-matias-coffee-bean
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory (refer to `.env.example` if available):

```env
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
DIFFICULTY=2
```

> **VG Feature:** When `NODE_ENV=test`, the difficulty automatically scales down to `1` for instant test execution without timeouts, while production environments enforce secure higher difficulty levels.

### 3. Running the Server

* **Development Mode (with live reload):**
```bash
npm run dev
```

* **Build & Production Mode:**
```bash
npm run build
npm start
```

---

## 🧪 Testing & Code Coverage

We strictly adhere to **Test-Driven Development (TDD)** principles (Red $\rightarrow$ Green $\rightarrow$ Refactor).

* Run all unit and integration tests:
```bash
npm test
```

* Run tests in watch mode:
```bash
npm run test:watch
```

* Generate code coverage report (targeting $\ge 80\%$):
```bash
npm run coverage
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| **GET** | `/blockchain` | Returns the complete blockchain ledger and length. |
| **POST** | `/transactions` | Validates input payload and adds a pending transaction. |
| **POST** | `/mine` | Mines pending transactions into a new block using Proof-of-Work and appends it. |
| **GET** | `/openapi.json` | Serves the raw OpenAPI 3.0 specification. |
| **GET** | `/reference` | Interactive Scalar API Reference documentation UI. |

---

## 🗺️ Codebase Knowledge Graph (graphify)

This repo ships with a [graphify](https://github.com/safishamsi/graphify) knowledge graph — a map of the whole codebase (**256 nodes · 300 edges · 15 communities**, no import cycles) so you can explore it without reading every file.

- `graphify-out/graph.html` — interactive, clickable graph
- `graphify-out/GRAPH_REPORT.md` — plain-language audit report (god nodes, communities, surprises)
- `graphify-out/graph.json` — raw graph data

It surfaces the core abstractions (`Block`, `Blockchain`, `Transaction`, `mineBlock()`) at a glance, and every edge is marked `EXTRACTED`/`INFERRED`/`AMBIGUOUS` — nothing is invented. Regenerate after code changes with `graphify update .`.

---

## 📜 TDD Commit History & Red-Green Proof

Per assignment requirements, tests were written before production code implementations. Below are highlighted reference commits demonstrating our Red-Green progression:

1. **Hash Utility Tests (Red $\rightarrow$ Green):** [Red `72e64c5`](https://github.com/matterattetatte/inl-1-matias-coffee-bean/commit/72e64c5) → [Green `72dc9d1`](https://github.com/matterattetatte/inl-1-matias-coffee-bean/commit/72dc9d1)
2. **Proof-of-Work Nonce & Difficulty Tests:** [Red `67f0efd`](https://github.com/matterattetatte/inl-1-matias-coffee-bean/commit/67f0efd) → [Green `88520b8`](https://github.com/matterattetatte/inl-1-matias-coffee-bean/commit/88520b8)
3. **API Integration & E2E Workflow Tests:** [Red `bdb9de5`](https://github.com/matterattetatte/inl-1-matias-coffee-bean/commit/bdb9de5) → [Green `23d713d`](https://github.com/matterattetatte/inl-1-matias-coffee-bean/commit/23d713d)
