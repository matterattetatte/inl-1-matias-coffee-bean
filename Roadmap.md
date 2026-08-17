# 🗺️ Roadmap

> Project roadmap for the **CoffeeChain Ledger** backend assignment.

---

# 🎯 Project Goal

Build a blockchain-inspired backend using **Node.js**, **Express**, **SHA-256 Proof-of-Work**, and **Test Driven Development (TDD)** that securely records Fair Trade coffee shipment transactions.

The roadmap is organized into milestones following a logical development order.

---

# 🚀 Milestone 1 — Project Setup

## Goals

- [x] Initialize Git repository
- [x] Create GitHub repository
- [x] Configure Node.js project
- [x] Install Express
- [x] Install Vitest
- [x] Install Supertest
- [x] Configure npm scripts
- [x] Create project folder structure

### Deliverables

```
src/
tests/
package.json
.gitignore
README.md
ROADMAP.md
```

---

# 🧱 Milestone 2 — Blockchain Models

## Goals

Implement the core classes.

### Tasks

- [x] Block class
- [x] Blockchain class
- [x] Transaction model
- [x] Genesis block
- [x] Pending transaction pool

### Deliverables

```
src/blockchain/Block.ts
src/blockchain/Blockchain.ts
src/schemas/transaction.schema.ts
```

---

# 🔐 Milestone 3 — SHA-256 Hashing (TDD)

## Tests First ✅

Write failing tests before implementation.

### Unit Tests

- [x] Same input → same hash
- [x] Different input → different hash
- [x] Hash is SHA-256
- [x] Hash length is 64 characters

### Implementation

- [x] Create hash utility
- [x] Use Node.js crypto module

---

# ⛏️ Milestone 4 — Proof-of-Work (TDD)

## Tests First ✅

Write mining tests before coding.

### Unit Tests

- [x] Finds valid nonce
- [x] Hash begins with required zeros
- [x] Nonce increases correctly
- [x] Block hash updates after mining

### Implementation

```
while(hash does not satisfy difficulty)
    nonce++
    hash = SHA256(...)
```

### Deliverables

- Working mining algorithm
- Difficulty support

---

# 🔗 Milestone 5 — Blockchain Logic

## Goals

Complete blockchain behavior.

### Tasks

- [x] Add transaction
- [x] Mine pending transactions
- [x] Clear pending pool
- [x] Link blocks
- [x] Store previous hash
- [x] Calculate block hash

---

# 🌐 Milestone 6 — REST API

## GET `/blockchain`

- [x] Return complete blockchain

---

## POST `/transactions`

- [x] Validate request
- [x] Add pending transaction

---

## POST `/mine`

- [x] Mine block
- [x] Append block
- [x] Return mined block

---

# 🛡️ Milestone 7 — Validation Middleware (VG)

## Goals

Reject invalid requests.

### Validate

- [x] sender
- [x] recipient
- [x] batchId
- [x] weightKg

Return:

```
400 Bad Request
```

for invalid payloads.

---

# 🧪 Milestone 8 — Integration Tests

Using **Supertest**

### Test Cases

- [x] GET /blockchain
- [x] POST /transactions
- [x] Reject invalid transaction
- [x] POST /mine
- [x] Pending transactions cleared
- [x] New block added
- [x] E2E workflow (farm → processor → roastery)

---

# ⚙️ Milestone 9 — Environment Configuration (VG)

## Development

```
NODE_ENV=development
DIFFICULTY=3
```

## Testing

```
NODE_ENV=test
DIFFICULTY=1
```

### Goals

- [x] Fast test execution
- [x] Real Proof-of-Work in production

---

# 📊 Milestone 10 — Coverage

## Goals

- [x] ≥80% code coverage (actual: 92.33% statements)
- [x] No failing tests (24/24 passing)
- [x] Clean test output

Run

```bash
npm run coverage
```

---

# 📚 Milestone 11 — Documentation

## README

- [x] Installation
- [x] API examples
- [x] Architecture
- [x] TDD explanation
- [x] Commit history
- [x] Three Red → Green commit links

---

# 🎓 Final Checklist

## Core Requirements

- [x] Express API
- [x] Blockchain implementation
- [x] SHA-256 hashing
- [x] Proof-of-Work
- [x] Pending transactions
- [x] Mining endpoint
- [x] Blockchain endpoint
- [x] Transaction endpoint

---

## Testing

- [x] Hash tests
- [x] Mining tests
- [x] Integration tests
- [x] TDD commit history

---

## VG Requirements

- [x] Middleware validation
- [x] Environment variables
- [x] Difficulty = 1 during tests
- [x] 80%+ coverage
- [x] Well-written README

---

# 🏁 Progress Tracker

| Milestone | Status |
|-----------|:------:|
| Project Setup | ✅ |
| Blockchain Models | ✅ |
| SHA-256 Hashing | ✅ |
| Proof-of-Work | ✅ |
| Blockchain Logic | ✅ |
| REST API | ✅ |
| Validation Middleware | ✅ |
| Integration Tests | ✅ |
| Environment Variables | ✅ |
| Code Coverage | ✅ |
| Documentation | ✅ |
| Final Submission | ⬜ |

---

# 🎯 Definition of Done

The project is considered complete when:

- ✅ All required API endpoints work correctly
- ✅ Proof-of-Work successfully mines valid blocks
- ✅ Unit and integration tests pass
- ✅ Test coverage is at least **80%** (currently 92.33%)
- ✅ Validation middleware rejects invalid input
- ✅ Mining difficulty changes automatically based on `NODE_ENV`
- ✅ README includes installation, API documentation, and TDD commit links
- ✅ Repository is ready for submission
