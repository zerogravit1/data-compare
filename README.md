# 🧮 Oracle Data Compare (TypeScript + Jest + ESM)

A Node.js + TypeScript project for comparing data between **two Oracle databases** (or any two datasets).  
Supports:
- Hash-based comparison for complex or large data
- Configurable test datasets
- Full Jest testing with ESM + `ts-jest`
- Future-ready for real Oracle integration via `oracledb`


## ⚙️ Features

| Feature | Description |
|----------|--------------|
| 🔁 Compare any two datasets | Arrays of records, JSON, or DB query results |
| ⚡ Hash-based comparison | Uses SHA-256 hashes for fast, stable equality checks |
| 🧩 Configurable | Plug in test data via JSON or real Oracle connections |
| 🧠 TypeScript + Jest (ESM) | Clean ESM imports, NodeNext module resolution |
| 🧰 Extendable | Ready for future DB query and TestRail integration |

---

## 🚀 Getting Started

### 1️⃣ Install dependencies

```bash
npm install
