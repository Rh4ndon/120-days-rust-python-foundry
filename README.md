# 🦀🐍 120 Days: Rust + Python Foundry

> A public, build-in-public training log: **Rust** as my primary systems and backend language, **Python** as my automation, testing and security scripting tool.

![Days](https://img.shields.io/badge/days-120-blue)
![Daily cap](https://img.shields.io/badge/daily_cap-2_hours-orange)
![XP](https://img.shields.io/badge/max_XP-12%2C000-green)
![AI code](https://img.shields.io/badge/AI_generated_code-zero-red)

**Who I am:** BSIT graduate (Networks & Cybersecurity), daily Linux user, 4 years of vanilla PHP + MySQL (XAMPP), comfortable with JavaScript and TypeScript, basic Python.

**Where I'm going:** Software Development · DevOps · Networks · Cybersecurity

---

## 📜 The Rules

| #   | Rule                        | What it means                                                                      |
| --- | --------------------------- | ---------------------------------------------------------------------------------- |
| 1   | **Zero AI code generation** | I write every line. Help comes from official docs and compiler or terminal errors. |
| 2   | **2-hour daily cap**        | 90 min main block + 30 min side block. 120 days = 240 hours.                       |
| 3   | **Commit daily**            | At least one meaningful commit per study day.                                      |
| 4   | **Build in public**         | Progress, mistakes and lessons are visible.                                        |

**Time split**

| Days    | Main block (90 min)              | Side block (30 min)           |
| ------- | -------------------------------- | ----------------------------- |
| 1–92    | 🦀 Rust                          | 🐍 Python / DSA / DevOps      |
| 93–102  | ⚛️ React + TypeScript            | 🐍 Python / DSA / DevOps      |
| 103–120 | 🚀 Deployment, hardening, launch | 🐍 Testing / DevOps / writing |

**Allowed sources**

- [The Rust Book](https://doc.rust-lang.org/book/), [Rust by Example](https://doc.rust-lang.org/rust-by-example/), [Rustlings](https://github.com/rust-lang/rustlings)
- [docs.rs](https://docs.rs/) and the [Tokio Tutorial](https://tokio.rs/tokio/tutorial)
- [Python Official Docs](https://docs.python.org/3/)
- Compiler, linter and terminal output (including `man` pages)
- Official docs for tools the projects depend on: PayMongo, Oracle Cloud, PostgreSQL, Docker, GitHub Actions, Caddy, React, Vite, TypeScript, pytest, Requests

**When a day runs over:** stop at 2 hours, note where I stopped, and continue tomorrow. XP rewards focused work, not rushing.

---

## 🎮 Character Stats & XP Tracker

**Earning XP:** +100 XP for a day with focused work, a commit and a log entry. Max **12,000 XP**.

| Stat            | Value                        |
| --------------- | ---------------------------- |
| Current day     | `0 / 120`                    |
| Total XP        | `0 / 12,000`                 |
| Rank            | 🌱 Novice Systems Apprentice |
| Current streak  | `0`                          |
| Longest streak  | `0`                          |
| Bosses defeated | `0 / 3`                      |

### Rank Tiers

| Rank                           | XP range        | Unlocks at       |
| ------------------------------ | --------------- | ---------------- |
| 🌱 Novice Systems Apprentice   | 0 – 3,499       | Day 1            |
| 🛡️ Network & Security Crafter  | 3,500 – 6,999   | Day 35 complete  |
| ⚙️ DevOps & Backend Builder    | 7,000 – 9,999   | Day 70 complete  |
| 👑 Full-Stack Systems Engineer | 10,000 – 12,000 | Day 100 complete |

### Act Progress

| Act                          | Days   | XP in act | Total XP at end | Status |
| ---------------------------- | ------ | --------- | --------------- | ------ |
| I: Foundations               | 1–35   | 3,500     | 3,500           | ⬜     |
| II: Networks & Async         | 36–70  | 3,500     | 7,000           | ⬜     |
| III: Full-Stack & Production | 71–120 | 5,000     | 12,000          | ⬜     |

### Boss Fights

| Boss            | Repository                                                                          | Days   | Status |
| --------------- | ----------------------------------------------------------------------------------- | ------ | ------ |
| 🗡️ Boss Fight 1 | [`rust-log-sentinel`](https://github.com/YOUR_USERNAME/rust-log-sentinel)           | 21–35  | ⬜     |
| 🐉 Boss Fight 2 | [`netprobe-rs`](https://github.com/YOUR_USERNAME/netprobe-rs)                       | 53–70  | ⬜     |
| 👑 Final Boss   | [`capstone-storefront-rs`](https://github.com/YOUR_USERNAME/capstone-storefront-rs) | 71–120 | ⬜     |

---

## 📦 The Four Repositories

| Repository                     | Purpose                                                                  | Highlights                                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `120-days-rust-python-foundry` | This repo: daily logs and practice                                       | Rustlings, DSA in Rust and Python, Linux and Docker notes                                                                                                   |
| `rust-log-sentinel`            | Multi-threaded security log forensics CLI                                | SSH/HTTP brute-force and anomaly detection, `clap`, `serde_json`, pure-Python benchmark, multi-stage Dockerfile, CI                                         |
| `netprobe-rs`                  | Async network probe                                                      | TCP port scanner, CIDR parser, banner grabber, HTTP health prober, `Semaphore` limiting, graceful shutdown, Python fault simulator, cross-platform releases |
| `capstone-storefront-rs`       | Portfolio and digital storefront for 6–8 BSIT capstone reference systems | Axum, SQLx, PostgreSQL, PayMongo, secure downloads, React, Oracle Cloud                                                                                     |

### Final Boss Architecture

| Layer        | Choice                                                                    |
| ------------ | ------------------------------------------------------------------------- |
| Frontend     | React + Vite + TypeScript (`react-ts`)                                    |
| Edge         | Caddy: automatic HTTPS, security headers, `/api/*` to Rust, `/*` to React |
| API          | Axum + SQLx (offline mode), Tower rate limiting                           |
| Database     | PostgreSQL, bound to `127.0.0.1` only                                     |
| Auth         | Argon2 password hashing + JWT for admin                                   |
| Payments     | PayMongo Checkout Sessions via `reqwest`                                  |
| Webhooks     | HMAC-SHA256 verification with `hmac` + `sha2`                             |
| Downloads    | Token-gated streaming with `tokio::fs::File` + `ReaderStream`             |
| File storage | `/var/private/capstones/`, read-only, outside Git and Docker images       |
| Hosting      | Oracle Cloud Always Free Ubuntu VPS                                       |

> 🔒 `.env` files and paid `.zip` files are **never** committed.

---

## 🗂️ Repository Layout

| Path            | Contents                                |
| --------------- | --------------------------------------- |
| `logs/`         | One file per day: `day-001.md`          |
| `rustlings/`    | Exercise solutions                      |
| `dsa/rust/`     | DSA implementations in Rust             |
| `dsa/python/`   | The same problems in Python             |
| `python/`       | Scripting and standard library practice |
| `notes/linux/`  | Linux and networking notes              |
| `notes/docker/` | Docker and CI notes                     |

### Daily Log Format

| Field                              | Entry |
| ---------------------------------- | ----- |
| Day / date                         |       |
| Built or studied                   |       |
| Hardest compiler or terminal error |       |
| What fixed it                      |       |
| Tomorrow's first step              |       |
| XP earned                          |       |

---

## ⚔️ Act I: Foundations (Days 1–35 · 3,500 XP)

### Core Rust + Python + DSA (Days 1–20)

- [ ] **Day 1:** 🦀 Book Ch. 1, toolchain and Cargo · 🐍 Set up this repo, `.gitignore`, log format
- [ ] **Day 2:** 🦀 Book Ch. 2, guessing game · 🐍 `pathlib`
- [ ] **Day 3:** 🦀 Book Ch. 3, common concepts + Rustlings · 🐍 `argparse`
- [ ] **Day 4:** 🦀 Book Ch. 4.1–4.2, ownership and borrowing · 🐍 Comprehensions
- [ ] **Day 5:** 🦀 Book Ch. 4.3, slices + Rustlings · 🐍 Linear search (Rust + Python)
- [ ] **Day 6:** 🦀 Book Ch. 5, structs · 🐍 `dataclasses`
- [ ] **Day 7:** 🦀 Book Ch. 6, enums and `match` · 🐍 `enum`
- [ ] **Day 8:** 🦀 Book Ch. 7, packages and modules · 🐍 Binary search (Rust + Python)
- [ ] **Day 9:** 🦀 Book Ch. 8, collections · 🐍 HashMap frequency counter
- [ ] **Day 10:** 🦀 Book Ch. 9, error handling · 🐍 Stack
- [ ] **Day 11:** 🦀 Book Ch. 10.1–10.2, generics and traits · 🐍 Queue
- [ ] **Day 12:** 🦀 Book Ch. 10.3, lifetimes + Rustlings · 🐍 `re`
- [ ] **Day 13:** 🦀 Book Ch. 11, testing · 🐍 `unittest`
- [ ] **Day 14:** 🦀 Book Ch. 12, `minigrep` · 🐍 `json` and `csv`
- [ ] **Day 15:** 🦀 Book Ch. 13, closures and iterators · 🐍 Generators
- [ ] **Day 16:** 🦀 Book Ch. 14, Cargo and crates.io · 🐍 Sliding window
- [ ] **Day 17:** 🦀 Book Ch. 15.1–15.3, `Box`, `Deref`, `Drop` · 🐍 Custom sorting
- [ ] **Day 18:** 🦀 Book Ch. 15.4–15.6, `Rc`, `RefCell`, cycles · 🐍 Linked list
- [ ] **Day 19:** 🦀 Book Ch. 16.1–16.2, threads and channels · 🐍 Binary tree and traversals
- [ ] **Day 20:** 🦀 Book Ch. 16.3–16.4, shared state + Rustlings catch-up · 🐍 `subprocess`

### 🗡️ Boss Fight 1: `rust-log-sentinel` (Days 21–35)

- [ ] **Day 21:** 🦀 Create repo, define scope, threat patterns and output schema · 🐍 Collect sanitized sample SSH and HTTP logs
- [ ] **Day 22:** 🦀 CLI arguments with `clap` · 🐍 Write a synthetic log generator
- [ ] **Day 23:** 🦀 Stream files line by line with buffered I/O · 🐍 Notes on `auth.log` and `journalctl`
- [ ] **Day 24:** 🦀 Parse SSH authentication events + tests · 🐍 Regex practice on edge cases
- [ ] **Day 25:** 🦀 Parse HTTP access log events + tests · 🐍 Notes on HTTP status codes and attack traces
- [ ] **Day 26:** 🦀 Custom error types, handle malformed lines · 🐍 Generate corrupted input
- [ ] **Day 27:** 🦀 SSH brute-force detection with time windows · 🐍 Review sliding window
- [ ] **Day 28:** 🦀 HTTP brute-force detection · 🐍 Labeled test dataset
- [ ] **Day 29:** 🦀 Anomaly rules: request spikes, path scanning · 🐍 Document false positives
- [ ] **Day 30:** 🦀 JSON reports with `serde_json` + human summary · 🐍 Validate the JSON output
- [ ] **Day 31:** 🦀 Multi-threaded processing with channels · 🐍 Pure-Python equivalent parser
- [ ] **Day 32:** 🦀 Integration tests, confirm threaded and single-threaded results match · 🐍 Benchmark script
- [ ] **Day 33:** 🦀 Profile, run `clippy`, record release-build benchmarks · 🐍 Chart or table of results
- [ ] **Day 34:** 🦀 Multi-stage Dockerfile, non-root runtime · 🐍 GitHub Actions: format, lint, test
- [ ] **Day 35:** 🦀 README, usage examples, tag `v0.1.0` · 🐍 Publish Act I retrospective 🏆

---

## 🛡️ Act II: Networks & Async (Days 36–70 · 7,000 XP total)

> ⚠️ Scan and probe **only** systems I own or have written permission to test.

### Networking and Tokio Training (Days 36–52)

- [ ] **Day 36:** 🦀 Blocking TCP client and server with `std::net` · 🐍 `ss` and listening sockets
- [ ] **Day 37:** 🦀 Simple line-based protocol over TCP · 🐍 Capture the handshake with `tcpdump`
- [ ] **Day 38:** 🦀 Tokio Tutorial: runtime, `async`/`await` · 🐍 `asyncio` basics
- [ ] **Day 39:** 🦀 `tokio::spawn` and task joining · 🐍 `asyncio` tasks
- [ ] **Day 40:** 🦀 `AsyncReadExt` and `AsyncWriteExt` echo server · 🐍 `asyncio` streams
- [ ] **Day 41:** 🦀 `mpsc` channels · 🐍 `asyncio.Queue`
- [ ] **Day 42:** 🦀 `Arc<Mutex<T>>` shared state · 🐍 Graph representation in Rust + Python
- [ ] **Day 43:** 🦀 `tokio::select!` · 🐍 Graph BFS
- [ ] **Day 44:** 🦀 `timeout` and cancellation · 🐍 Graph DFS
- [ ] **Day 45:** 🦀 `Semaphore` concurrency limits · 🐍 BFS/DFS routing simulation
- [ ] **Day 46:** 🦀 Errors with `thiserror` and `anyhow` · 🐍 Python exception handling
- [ ] **Day 47:** 🦀 Structured logging with `tracing` · 🐍 `logging`
- [ ] **Day 48:** 🦀 IPv4, CIDR masks and host ranges with bit operations · 🐍 Verify with `ipaddress`
- [ ] **Day 49:** 🦀 Async DNS resolution · 🐍 `dig` and record types
- [ ] **Day 50:** 🦀 Banner grabbing from local test services · 🐍 `curl -v` and protocol greetings
- [ ] **Day 51:** 🦀 TLS connections and health checks · 🐍 Certificate inspection with `openssl`
- [ ] **Day 52:** 🦀 Mini concurrent checker combining Days 38–51 · 🐍 Networking notes cleanup

### 🐉 Boss Fight 2: `netprobe-rs` (Days 53–70)

- [ ] **Day 53:** 🦀 Create repo, design modules and CLI · 🐍 Define authorized test lab
- [ ] **Day 54:** 🦀 Single-port TCP connect check with timeout · 🐍 Compare against `ss` output
- [ ] **Day 55:** 🦀 Port list and range parsing + tests · 🐍 Edge-case list
- [ ] **Day 56:** 🦀 Concurrent scanning with Tokio tasks · 🐍 Local test listeners
- [ ] **Day 57:** 🦀 `Semaphore` rate limiting · 🐍 File descriptor limits (`ulimit`)
- [ ] **Day 58:** 🦀 CIDR subnet parser + tests · 🐍 Cross-check with `ipaddress`
- [ ] **Day 59:** 🦀 Multi-host scanning with size safeguards · 🐍 Docker test network
- [ ] **Day 60:** 🦀 Active service banner grabber · 🐍 Fault simulator: fake banners
- [ ] **Day 61:** 🦀 Handle binary, oversized and missing banners · 🐍 Fault: slow responses
- [ ] **Day 62:** 🦀 HTTP health prober · 🐍 Fault: bad status codes
- [ ] **Day 63:** 🦀 HTTPS probing and TLS errors · 🐍 Fault: broken or reset connections
- [ ] **Day 64:** 🦀 Ctrl+C graceful shutdown with partial results · 🐍 Test interruption behavior
- [ ] **Day 65:** 🦀 `thiserror`/`anyhow` + `tracing` cleanup · 🐍 Automate the fault suite
- [ ] **Day 66:** 🦀 Table and JSON output · 🐍 Assert on JSON output
- [ ] **Day 67:** 🦀 Integration tests and `clippy` · 🐍 Full fault-simulator run
- [ ] **Day 68:** 🦀 Multi-stage Dockerfile · 🐍 CI for tests and lint
- [ ] **Day 69:** 🦀 Cross-platform release workflow (Linux x86_64 and ARM64, Windows, macOS) · 🐍 Smoke test the artifacts
- [ ] **Day 70:** 🦀 README, demo, tag `v0.1.0` · 🐍 Act II retrospective; check Oracle Cloud and PayMongo account signup requirements 🏆

---

## 👑 Act III: Final Boss (Days 71–120 · 12,000 XP total)

### Backend, Payments and Security (Days 71–92)

- [ ] **Day 71:** 🦀 Create repo; `.gitignore` for `.env` and `*.zip` first; architecture and threat model · 🐍 Enable secret scanning
- [ ] **Day 72:** 🦀 Axum skeleton, `/api/health`, config from environment · 🐍 `.env.example`
- [ ] **Day 73:** 🦀 `docker-compose.yml` with Postgres on `127.0.0.1` · 🐍 `psql` practice
- [ ] **Day 74:** 🦀 SQLx migrations: products, orders, download tokens, webhook events · 🐍 Compare PostgreSQL with MySQL
- [ ] **Day 75:** 🦀 Product list and detail endpoints · 🐍 `pytest` + `requests` setup
- [ ] **Day 76:** 🦀 SQLx offline mode, commit `.sqlx/` metadata · 🐍 API tests for products
- [ ] **Day 77:** 🦀 Argon2 password hashing and admin seeding · 🐍 Authentication notes
- [ ] **Day 78:** 🦀 Admin login and JWT issuing with expiry · 🐍 Login tests
- [ ] **Day 79:** 🦀 Protected admin routes and product management · 🐍 Unauthorized and forged-token tests
- [ ] **Day 80:** 🦀 Input validation and consistent error responses · 🐍 Negative input tests
- [ ] **Day 81:** 🦀 Tower rate limiting; design per-IP limits for login · 🐍 Rate-limit tests
- [ ] **Day 82:** 🦀 PayMongo Checkout Session in test mode, price set server-side · 🐍 Read PayMongo API docs
- [ ] **Day 83:** 🦀 Persist orders and handle checkout errors · 🐍 Checkout tests
- [ ] **Day 84:** 🦀 Webhook HMAC verification over the raw body (`timestamp.body`), constant-time check · 🐍 Signed test requests
- [ ] **Day 85:** 🦀 Handle `checkout_session.payment.paid`, check amount and timestamp, ignore duplicates · 🐍 Invalid HMAC and replay rejection tests
- [ ] **Day 86:** 🦀 Random, hashed, expiring download tokens · 🐍 Expired and unknown token tests
- [ ] **Day 87:** 🦀 Stream `.zip` with `tokio::fs::File` + `ReaderStream` · 🐍 Checksum verification with dummy files
- [ ] **Day 88:** 🦀 Path traversal defenses and download limits · 🐍 Traversal tests
- [ ] **Day 89:** 🦀 `tracing` audit logs without secrets or tokens · 🐍 Log review
- [ ] **Day 90:** 🦀 Non-root multi-stage Dockerfile, read-only capstone volume · 🐍 Verify container user and mounts
- [ ] **Day 91:** 🦀 GitHub Actions: format, lint, offline build · 🐍 Run `pytest` against a Postgres service in CI
- [ ] **Day 92:** 🦀 End-to-end test-mode purchase and backend fixes · 🐍 API documentation

### React + TypeScript Frontend (Days 93–102)

- [ ] **Day 93:** ⚛️ Scaffold Vite `react-ts`, dev proxy for `/api` · 🐍 Frontend CI job
- [ ] **Day 94:** ⚛️ Routing and layout · 🐍 DSA review: searching
- [ ] **Day 95:** ⚛️ Typed API client · 🐍 DSA review: stack and queue
- [ ] **Day 96:** ⚛️ Portfolio and about pages · 🐍 DSA review: hash maps
- [ ] **Day 97:** ⚛️ Product catalog and detail pages · 🐍 DSA review: sliding window
- [ ] **Day 98:** ⚛️ Checkout flow · 🐍 DSA review: sorting
- [ ] **Day 99:** ⚛️ Success, cancel and download pages (the server confirms payment, not the redirect) · 🐍 DSA review: trees
- [ ] **Day 100:** ⚛️ Admin login and dashboard · 🐍 DSA review: graphs 👑
- [ ] **Day 101:** ⚛️ Loading and error states, accessibility, mobile layout · 🐍 Full API test run
- [ ] **Day 102:** ⚛️ Production build and frontend review · 🐍 Dependency audit

### Deployment, Hardening and Launch (Days 103–120)

- [ ] **Day 103:** 🚀 Provision Oracle Cloud Always Free Ubuntu VPS within current limits · 🐍 Record instance setup
- [ ] **Day 104:** 🚀 Non-root sudo user and SSH keys · 🐍 Confirm key login in a second session
- [ ] **Day 105:** 🚀 Disable password login, `PermitRootLogin no` · 🐍 Test rejected logins
- [ ] **Day 106:** 🚀 Oracle VCN rules: inbound 22, 80, 443 only · 🐍 Network diagram
- [ ] **Day 107:** 🚀 Host `iptables` rules for 22, 80, 443, persisted across reboot · 🐍 Reboot test
- [ ] **Day 108:** 🚀 Fail2ban · 🐍 Run `rust-log-sentinel` on server auth logs
- [ ] **Day 109:** 🚀 `unattended-upgrades` · 🐍 Verify with a dry run
- [ ] **Day 110:** 🚀 Docker install, ARM64-compatible image builds if using Ampere · 🐍 Deployment checklist
- [ ] **Day 111:** 🚀 Server `.env` with tight permissions, private files in `/var/private/capstones/` · 🐍 Verify read-only access
- [ ] **Day 112:** 🚀 Deploy API and Postgres, bound to localhost · 🐍 Health checks
- [ ] **Day 113:** 🚀 Domain, Caddy HTTPS, `/api/*` to Rust and `/*` to React · 🐍 Verify certificate
- [ ] **Day 114:** 🚀 Security headers and real client IP for rate limiting · 🐍 Header tests
- [ ] **Day 115:** 🚀 External port audit with `netprobe-rs` from outside the server · 🐍 Publish sanitized results
- [ ] **Day 116:** 🚀 Database backups and a restore drill · 🐍 Backup script
- [ ] **Day 117:** 🚀 Live smoke tests: HTTPS, test-mode purchase, webhook, download, expiry · 🐍 Automate the safe checks
- [ ] **Day 118:** 🚀 Final documentation, architecture diagram, demo · 🐍 Fresh-clone setup test
- [ ] **Day 119:** 🚀 Resume and portfolio update with measured results · 🐍 LinkedIn launch post draft
- [ ] **Day 120:** 🚀 Launch, retrospective, next goals · 🐍 Final log and XP tally 🎉

---

## ✅ Definition of Done

- [ ] All four repositories are public, with clear READMEs
- [ ] CI passes on all three project repositories
- [ ] No secrets or paid files anywhere in Git history
- [ ] Only ports 22, 80 and 443 are reachable from outside
- [ ] Invalid webhook signatures and expired download tokens are rejected
- [ ] I can explain every line I committed

---

## 🤝 Contributing & Open-Source Improvements

Issues and pull requests are welcome, especially for bug reports, documentation fixes, extra test cases and security hardening ideas.

- Open an issue before starting a large change.
- Keep pull requests small and include tests where relevant.
- Because this is a learning repository, explain **why** a change is better and link the official docs where possible.
- Please don't submit AI-generated code.
- Report security vulnerabilities privately through GitHub's private vulnerability reporting, not in a public issue.

After Day 120, I aim to contribute upstream: start with documentation fixes or `good first issue` tasks in Rust tools I used along the way.

---

_One day, one commit, 100 XP._ 🦀
