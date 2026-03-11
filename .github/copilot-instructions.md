# Copilot instructions for `spinner`

## Current repository state
- The workspace is currently empty (no source files, build config, tests, or docs were found).
- No existing agent guidance files were found (`README.md`, `AGENTS.md`, `.cursorrules`, etc.).
- Treat this as a bootstrap repository and avoid assuming language/framework/tooling.

## What to do first on new tasks
1. Discover project shape before coding:
   - List top-level files/folders.
   - Identify the first authoritative project file (for example: `package.json`, `pyproject.toml`, `pom.xml`, `.sln`, `Dockerfile`).
2. Infer workflows only from checked-in files/scripts.
3. If required build/test/run commands are not discoverable, ask the user for the canonical command instead of guessing.

## Architecture guidance (until code exists)
- There are currently no defined service boundaries, modules, or data flows.
- When adding initial structure, keep boundaries explicit (for example, separate app entrypoint, domain logic, and integration adapters).
- Document major structural decisions in the first `README.md` or architecture note so future agents can follow established intent.

## Conventions for AI agents in this repo
- Prefer minimal, focused changes; avoid creating speculative scaffolding not requested by the user.
- Preserve existing style once files exist; do not mass-reformat unrelated files.
- Reference concrete files when explaining decisions (for example: `src/...`, `tests/...`) once they are present.
- Update this file when new workflows or patterns become discoverable.

## Priority for future updates to this file
When the first real project files appear, add:
- Exact build/test/debug commands.
- Actual module/service boundaries and integration points.
- Project-specific coding/testing patterns backed by file examples.
- External dependencies and how they are configured.
