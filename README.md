# 🦀🐍 120 Days: Rust + Python Foundry

> A public, build-in-public training log: **Rust** as my primary systems and backend language, **Python** as my automation, testing and security scripting tool.

![Days](https://img.shields.io/badge/days-120-blue)
![Daily cap](https://img.shields.io/badge/daily_cap-2_hours-orange)
![XP](https://img.shields.io/badge/max_XP-12%2C000-green)
![AI code](https://img.shields.io/badge/AI_generated_code-zero-red)

> ## 🎮 [**Open the live interactive tracker →**](https://rh4ndon.github.io/120-days-rust-python-foundry/)
>
> Daily lessons, XP, rank, streak and reflections live there. [`docs/progress.json`](docs/progress.json) is the **single source of truth** for my progress.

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

### Time Split

| Days    | Main block (90 min)              | Side block (30 min)           |
| ------- | -------------------------------- | ----------------------------- |
| 1–92    | 🦀 Rust                          | 🐍 Python / DSA / DevOps      |
| 93–102  | ⚛️ React + TypeScript            | 🐍 Python / DSA / DevOps      |
| 103–120 | 🚀 Deployment, hardening, launch | 🐍 Testing / DevOps / writing |

### Allowed Sources

- [The Rust Book](https://doc.rust-lang.org/book/), [Rust by Example](https://doc.rust-lang.org/rust-by-example/), [Rustlings](https://github.com/rust-lang/rustlings)
- [docs.rs](https://docs.rs/) and the [Tokio Tutorial](https://tokio.rs/tokio/tutorial)
- [Python Official Docs](https://docs.python.org/3/)
- Compiler, linter and terminal output (including `man` pages)
- Official docs for tools the projects depend on: PayMongo, Oracle Cloud, PostgreSQL, Docker, GitHub Actions, Caddy, React, Vite, TypeScript, pytest, Requests

**When a day runs over:** stop at 2 hours, note where I stopped, and continue tomorrow. XP rewards focused work, not rushing.

---

## 🗺️ Act Progress

| Act                          | Days   | XP in act | Total XP at end |
| ---------------------------- | ------ | --------- | --------------- |
| I: Foundations               | 1–35   | 3,500     | 3,500           |
| II: Networks & Async         | 36–70  | 3,500     | 7,000           |
| III: Full-Stack & Production | 71–120 | 5,000     | 12,000          |

## ⚔️ Boss Fights

| Boss            | Repository                                                                    | Days   |
| --------------- | ----------------------------------------------------------------------------- | ------ |
| 🗡️ Boss Fight 1 | [`rust-log-sentinel`](https://github.com/Rh4ndon/rust-log-sentinel)           | 21–35  |
| 🐉 Boss Fight 2 | [`netprobe-rs`](https://github.com/Rh4ndon/netprobe-rs)                       | 53–70  |
| 👑 Final Boss   | [`capstone-storefront-rs`](https://github.com/Rh4ndon/capstone-storefront-rs) | 71–120 |

---

## 📦 The Four Repositories

| Repository                     | Purpose                                                                  | Highlights                                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `120-days-rust-python-foundry` | This repo: tracker and practice                                          | Rustlings, DSA in Rust and Python, Linux and Docker notes                                                                                                   |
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

| Path            | Contents                                           |
| --------------- | -------------------------------------------------- |
| `docs/`         | Interactive GitHub Pages tracker + `progress.json` |
| `rustlings/`    | Exercise solutions                                 |
| `dsa/rust/`     | DSA implementations in Rust                        |
| `dsa/python/`   | The same problems in Python                        |
| `python/`       | Scripting and standard library practice            |
| `notes/linux/`  | Linux and networking notes                         |
| `notes/docker/` | Docker and CI notes                                |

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
