# GEMINI.md - Tree-Sitter Dice Development Workflow

## 1. Branching Strategy
- **main**: Reserved exclusively for production-ready, tagged releases. This branch must remain clean and stable.
- **dev**: The primary development branch. All new features, bug fixes, and experiments must happen here.

## 2. Development Lifecycle
1. **Sync**: Before starting any work, ensure the `dev` branch is fully synced and merged with the latest `main`.
2. **Work**: Perform all changes, tests, and validations on the `dev` branch.
3. **Review**: Once a task is complete, notify the user for confirmation.
4. **Merge**: After user approval, merge `dev` into `main` and tag the release (e.g., `v0.x.x`).
5. **Clean**: Keep `main` as a high-signal branch for production releases only.

## 3. Deployment & Release
- Versioning follows SemVer.
- Tags should be pushed to the remote repository upon release.
