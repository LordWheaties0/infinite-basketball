# Infinite Basketball

## Preserve the game

- Always edit `Infinite-Basketball-10.0-RC.html` in place for game changes. Keep the filename and single-file format.
- Preserve every existing feature, Roadmap item, Help entry and the US/metric toggle.
- Keep local device saves compatible. Preserve existing storage keys and support older save formats. Never clear user data during testing or migration.

## Build the game

Run `make build` from the repository root on every build, including after the last game edit and before verification. It overwrites `index.html` with `Infinite-Basketball-10.0-RC.html` and checks that they match byte for byte. Never edit `index.html` separately. Include the generated sw.js shell revision and updated mirror in the same commit as the source. Stop if the build fails.

## Verify before publishing

Run the full syntax and runtime checks after each change.

1. Validate the entire HTML and CSS and syntax-check all JavaScript, including inline event handlers.
2. In an isolated browser profile, test all four career roles separately — Player, Coach, General manager and Franchise owner. For each role, start a career, exercise role-specific actions and changed features, advance the simulation and verify the results.
3. For each role, check Roadmap and Help, switch units both ways, save locally, reload and resume. Also load a copy of a pre-change save and verify that progress survives another save and reload.
4. Check for console errors, uncaught exceptions and unhandled promise rejections throughout. Fix failures and rerun the full suite. If any check is blocked, skipped or failing, report it and stop before publishing.

## Publish automatically

Once all checks pass with zero errors, automatically use the GitHub connector to create a fresh `codex/<short-description>` branch from `main`, commit the verified changes to it and open a pull request against `main`. Include the checks and results for each role in the PR description and return the PR link. Never commit directly to `main`.
