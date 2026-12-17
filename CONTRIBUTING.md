# Contributing

Thank you for your interest in contributing.

- Open a pull request against `main`. Every pull request is checked by
  [`silk.yml`](.github/workflows/silk.yml): conventional commits, the pull request
  title, the DCO sign-off, markdown lint and Biome, plus this repository's own checks.
- Write commit messages as [Conventional Commits](https://www.conventionalcommits.org/).
  The `commit-msg` hook checks them locally.
- Sign off every commit (`git commit -s`) to certify the [Developer Certificate of Origin](DCO).
- Run `pnpm install` first; it installs the git hooks.
- When a check fails, its summary names the operation that failed; open the run only for the full log.

By contributing you agree that your contributions are licensed under the [MIT License](LICENSE)
and that you follow the [Code of Conduct](CODE_OF_CONDUCT.md).
