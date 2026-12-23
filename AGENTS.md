# ACADEMIA — AI Development Instructions

## 1. Project Mission

ACADEMIA is a privacy-first, local-first, offline-first personal AI desktop environment.

The long-term goal is to build a portable AI workspace that can run on the user's computer, use local AI models, protect personal information, and support learning, research, coding, work, and daily life.

Windows is the first target platform. Linux and macOS may follow.

## 2. Core Principles

- Privacy and user control come first.
- Prefer free and open-source technologies.
- Do not introduce paid services or APIs without explicit user approval.
- Store personal information locally by default.
- Offline functionality must work without internet access.
- Internet access must be explicitly controlled.
- Never expose secrets, passwords, API keys, or private information.
- Never claim that a feature works unless it has been implemented and tested.
- Never replace real functionality with simulations while presenting it as complete.

## 3. Current Project Status

The repository currently contains a React, TypeScript, and Vite frontend prototype.

Existing components include:
- Chat
- Workspace
- Library
- Settings
- Security
- Engines
- Landing page

Important limitations:
- Chat responses are simulated.
- Model downloads are simulated.
- Security interface claims are not yet backed by complete security implementation.
- The project is not yet a complete Tauri desktop application.
- Local AI inference has not yet been integrated.
- Persistent local data storage has not yet been implemented.

Do not misrepresent these features.

## 4. Development Architecture

Target architecture:

- Frontend: React + TypeScript
- Desktop framework: Tauri 2
- Desktop integration: Rust
- Backend services: Python + FastAPI where appropriate
- Local database: SQLite
- Local AI runtime: Ollama initially
- Version control: Git + GitHub

Keep the architecture modular.

## 5. AI Agent Responsibilities

Agents may work as:
- Project architect
- Frontend developer
- Backend developer
- AI engine developer
- Privacy and security reviewer
- Department developer
- Testing engineer
- Documentation engineer

Every task must have a clear scope and acceptance criteria.

## 6. Security Rules

- Never commit credentials or secrets.
- Never weaken authentication or security controls for convenience.
- Never transmit user data externally without explicit permission.
- Never introduce hidden telemetry.
- Never claim encryption or privacy guarantees without verified implementation.
- Review dependencies before adding them.
- Avoid unnecessary network permissions.

## 7. Development Workflow

Before changing code:

1. Inspect the existing implementation.
2. Understand its dependencies.
3. Identify files affected.
4. Explain the intended change.

After changing code:

1. Run relevant tests.
2. Run `npm run build` for frontend changes.
3. Report failures honestly.
4. Summarize changed files.
5. Explain remaining limitations.

Do not overwrite working features unnecessarily.

## 8. Git and Approval

- Use separate branches for substantial features.
- Keep changes small and reviewable.
- Do not delete project files without approval.
- Do not merge or publish changes without user approval.
- Never force-push.
- Preserve a working build.

## 9. First Release Target: ACADEMIA 0.1

Prioritize:

1. Reliable desktop application foundation.
2. Local AI inference.
3. Real chat functionality.
4. Local conversation storage.
5. Hardware-aware model selection.
6. Model installation and management.
7. Local document reading.
8. Privacy and security controls.
9. Clear offline operation.

Advanced multimedia and VPN features should wait until the foundation is stable.

## 10. Communication

Use clear explanations.

For every task, report:
- Objective
- Files changed
- Implementation
- Tests performed
- Verified result
- Known limitations

Do not make assumptions about user approval.