# Code-Enforced Guardrails Resources

## Knowledge

- [Documentation: ArchUnit User Guide](https://www.archunit.org/userguide/html/000_Index.html)
  Official guide for expressing architecture rules as Java tests. Use for: package and module dependency rules.
- [Documentation: ESLint `no-restricted-imports`](https://eslint.org/docs/latest/rules/no-restricted-imports)
  Official rule reference for banning imports by path or pattern, with custom messages. Use for: frontend boundary rules.
- [Documentation: ESLint Configuration Files](https://eslint.org/docs/head/use/configure/configuration-files)
  Covers linter options, including unused-directive reporting. This page tracks the development branch, so check it against your version.
- [Documentation: Maven Failsafe, Inclusions and Exclusions](https://maven.apache.org/surefire/maven-failsafe-plugin/examples/inclusion-exclusion.html)
  Default integration-test naming patterns. Use for: routing tests to the right build phase.

## Source under review (unverified)

- The layering model (trust pyramid, five architectural rules) comes from a secondhand summary of a talk by Lauren Tan about an internal framework called Dune. The original talk was not located during review, and the summary's details (employer, platform, figures) could not be confirmed. Use the model as a framing device, not as evidence.

## Wisdom (Communities)

- None selected yet. Good places to test these ideas: your own team's code review channel, or the maintainers' forums for the tools above.

## Gaps

- The original Dune talk: find the official conference talk page and confirm the speaker, title, and claims.
- Evidence that prose rules are violated more often than enforced rules, from a real codebase. Measure this in your own repository.
