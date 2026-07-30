# 🗺️ Roadmap

> Project roadmap for the **CoffeeChain Ledger** backend assignment.

---

# 🎯 Project Goal

Build a blockchain-inspired backend using **Node.js**, **Express**, **SHA-256 Proof-of-Work**, and **Test Driven Development (TDD)** that securely records Fair Trade coffee shipment transactions.

The roadmap is organized into milestones following a logical development order, similar to common software project roadmaps that emphasize goals, deliverables, and progress tracking. :contentReference[oaicite:0]{index=0}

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

- [ ] Block class
- [ ] Blockchain class
- [ ] Transaction model
- [ ] Genesis block
- [ ] Pending transaction pool

### Deliverables

```
Block.js
Blockchain.js
Transaction.js
```

---

# 🔐 Milestone 3 — SHA-256 Hashing (TDD)

## Tests First ✅

Write failing tests before implementation.

### Unit Tests

- [ ] Same input → same hash
- [ ] Different input → different hash
- [ ] Hash is SHA-256
- [ ] Hash length is 64 characters

### Implementation

- [ ] Create hash utility
- [ ] Use Node.js crypto module

---

# ⛏️ Milestone 4 — Proof-of-Work (TDD)

## Tests First ✅

Write mining tests before coding.

### Unit Tests

- [ ] Finds valid nonce
- [ ] Hash begins with required zeros
- [ ] Nonce increases correctly
- [ ] Block hash updates after mining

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

- [ ] Add transaction
- [ ] Mine pending transactions
- [ ] Clear pending pool
- [ ] Link blocks
- [ ] Store previous hash
- [ ] Calculate block hash

---

# 🌐 Milestone 6 — REST API

## GET `/blockchain`

- [ ] Return complete blockchain

---

## POST `/transactions`

- [ ] Validate request
- [ ] Add pending transaction

---

## POST `/mine`

- [ ] Mine block
- [ ] Append block
- [ ] Return mined block

---

# 🛡️ Milestone 7 — Validation Middleware (VG)

## Goals

Reject invalid requests.

### Validate

- [ ] sender
- [ ] recipient
- [ ] batchId
- [ ] weightKg

Return:

```
400 Bad Request
```

for invalid payloads.

---

# 🧪 Milestone 8 — Integration Tests

Using **Supertest**

### Test Cases

- [ ] GET /blockchain
- [ ] POST /transactions
- [ ] Reject invalid transaction
- [ ] POST /mine
- [ ] Pending transactions cleared
- [ ] New block added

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

- [ ] Fast test execution
- [ ] Real Proof-of-Work in production

---

# 📊 Milestone 10 — Coverage

## Goals

- [ ] ≥80% code coverage
- [ ] No failing tests
- [ ] Clean test output

Run

```bash
npm run coverage
```

---

# 📚 Milestone 11 — Documentation

## README

- [ ] Installation
- [ ] API examples
- [ ] Architecture
- [ ] TDD explanation
- [ ] Commit history
- [ ] Three Red → Green commit links

---

# 🎓 Final Checklist

## Core Requirements

- [ ] Express API
- [ ] Blockchain implementation
- [ ] SHA-256 hashing
- [ ] Proof-of-Work
- [ ] Pending transactions
- [ ] Mining endpoint
- [ ] Blockchain endpoint
- [ ] Transaction endpoint

---

## Testing

- [ ] Hash tests
- [ ] Mining tests
- [ ] Integration tests
- [ ] TDD commit history

---

## VG Requirements

- [ ] Middleware validation
- [ ] Environment variables
- [ ] Difficulty = 1 during tests
- [ ] 80%+ coverage
- [ ] Well-written README

---

# 🏁 Progress Tracker

| Milestone | Status |
|-----------|:------:|
| Project Setup | ⬜ |
| Blockchain Models | ⬜ |
| SHA-256 Hashing | ⬜ |
| Proof-of-Work | ⬜ |
| Blockchain Logic | ⬜ |
| REST API | ⬜ |
| Validation Middleware | ⬜ |
| Integration Tests | ⬜ |
| Environment Variables | ⬜ |
| Code Coverage | ⬜ |
| Documentation | ⬜ |
| Final Submission | ⬜ |

---

# 🎯 Definition of Done

The project is considered complete when:

- ✅ All required API endpoints work correctly
- ✅ Proof-of-Work successfully mines valid blocks
- ✅ Unit and integration tests pass
- ✅ Test coverage is at least **80%**
- ✅ Validation middleware rejects invalid input
- ✅ Mining difficulty changes automatically based on `NODE_ENV`
- ✅ README includes installation, API documentation, and TDD commit links
- ✅ Repository is ready for submission
