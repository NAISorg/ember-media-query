# How To Contribute

## Installation

- `git clone <repository-url>`
- `cd ember-media-query`
- `pnpm install`

## Linting

- `pnpm lint`
- `pnpm lint:fix`

## Building the addon

- `pnpm build`

## Running tests

- `pnpm test` – Runs the test suite on the current Ember version
- `pnpm test:playwright` – Runs the browser tests after `pnpm exec playwright install`
- Run `pnpm start` and visit [http://localhost:4200/tests/](http://localhost:4200/tests/) to run QUnit interactively

## Running the test application

- `pnpm start`
- Visit the test application at [http://localhost:4200](http://localhost:4200).

Development requires Node.js 22.18 or later on the 22.x line, or Node.js 24.11 or later, and pnpm.
