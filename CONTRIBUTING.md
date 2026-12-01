# Contributing to Smart Voting Assistant

Thank you for your interest in improving **Smart Voting Assistant**! We welcome bug fixes, translation improvements across Indian languages, accessibility enhancements, and ECI rule updates.

## Local Development

```bash
git clone https://github.com/NANIPRABHAS1302/voting-checker.git
cd voting-checker
npm ci
npm start
```

Open `http://localhost:8080` and verify `http://localhost:8080/health`.

## Verification Before Opening a PR

1. Syntax check all JavaScript entry points:
   ```bash
   node --check server.js api/chat.js api/health.js public/script.js
   ```
2. Run the built-in Node test suite:
   ```bash
   npm test
   ```
3. Ensure UI changes remain XSS-safe (use `textContent` / DOM nodes, never `innerHTML`) and maintain accurate Election Commission of India (ECI) guidelines.

## Pull Request Guidelines

- Keep commits atomic and use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`).
- Update translations across all 6 supported languages (`en`, `te`, `kn`, `ta`, `ml`, `hi`) when adding UI strings.
- Fill out the PR template checklist completely.
