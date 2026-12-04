# Contributing

Contributions are always welcome, no matter how large or small!

We want this community to be friendly and respectful to each other. Please follow it in all your interactions with the project. Before contributing, please read the [code of conduct](./CODE_OF_CONDUCT.md).

If you have found an issue or would like to request a new feature, simply create a new issue. Be sure to fill out as much information as possible.

## Reporting Bugs & Feature Requests

If you would like to submit a feature request or report a bug, we encourage you to first look through the [issues](https://github.com/oblador/react-native-vector-icons/issues) and [pull requests](https://github.com/oblador/react-native-vector-icons/pulls) before filing a new issue.

## Submitting a Pull Request

If you wish to submit a pull request for a new feature or issue, you should start by forking this repository first. This should get you setup on your local machine:

1. [Fork the repository](https://github.com/oblador/react-native-vector-icons/fork) on GitHub and clone your fork.
2. Add this repository as `upstream` and create a branch from its `master`:

   ```sh
   git remote add upstream https://github.com/oblador/react-native-vector-icons.git
   git fetch upstream
   git checkout -b <branch-name> upstream/master
   ```

3. Make your change, then follow the [development workflow](#development-workflow) below to install dependencies, lint and test.
4. Push the branch to your fork and open a pull request against `master` of `oblador/react-native-vector-icons`.

## Development workflow

This project is a monorepo managed using [pnpm workspaces](https://pnpm.io/workspaces). It contains the following packages:

- The library packages in `packages/common` and `packages/get-image`
- Example apps in `apps/icon-explorer` and `apps/directory`
- Fonts in `packages/fontname` e.g. `packages/fontawesome6`

To get started with the project, run `pnpm install` in the root directory to install the required dependencies for each package:

```sh
pnpm install
```

> Since the project relies on pnpm workspaces, you cannot use [`npm`](https://github.com/npm/cli) for development.

[IconExplorer](/apps/icon-explorer/) demonstrates usage of the library. You need to run it to test any changes you make.

It is configured to use the local version of the library, so any changes you make to the library's source code will be reflected in the example app. Changes to the library's JavaScript code will be reflected in the example app without a rebuild, but native code changes will require a rebuild of the example app.

If you want to use Android Studio or XCode to edit the native code, you can open `apps/icon-explorer/android` or `apps/icon-explorer/ios` in those editors. To edit the Objective-C or Swift files, run `pod install` in `apps/icon-explorer/ios`, then open the generated `IconExplorer.xcworkspace` in XCode and find the source files at `Pods > Development Pods > @react-native-vector-icons/ant-design`.

To edit the Java or Kotlin files, open `apps/icon-explorer/android` in Android Studio and find the source files at `react-native-vector-icons` under `Android`.

You can use various commands from the root directory to work with the project. The examples below use `pnpm --filter`, which runs a script in the icon-explorer app.

To start the packager:

```sh
pnpm --filter @react-native-vector-icons/icon-explorer start
```

To run the example app on Android:

```sh
pnpm --filter @react-native-vector-icons/icon-explorer android
```

To run the example app on iOS:

```sh
pnpm --filter @react-native-vector-icons/icon-explorer ios
```

By default, the example is configured to build with the old architecture. To run the example with the new architecture, you can do the following:

1. For Android, run:

   ```sh
   ORG_GRADLE_PROJECT_newArchEnabled=true pnpm --filter @react-native-vector-icons/icon-explorer android
   ```

2. For iOS, run:

   ```sh
   cd apps/icon-explorer/ios && RCT_NEW_ARCH_ENABLED=1 pod install && cd -
   pnpm --filter @react-native-vector-icons/icon-explorer ios
   ```

If you are building for a different architecture than your previous build, make sure to remove the build folders first. You can run the following command to cleanup all build folders:

```sh
pnpm run clean
```

To confirm that the app is running with the new architecture, you can check the Metro logs for a message like this:

```sh
Running "IconExplorer" with {"fabric":true,"initialProps":{"concurrentRoot":true},"rootTag":1}
```

Note the `"fabric":true` and `"concurrentRoot":true` properties.

Make sure your code passes all of our linting. Run the following to verify:

```sh
pnpm run lint
```

To fix formatting errors, run the following:

```sh
pnpm run lint:biome --fix
```

Remember to add tests for your change if possible. Run the unit tests by:

```sh
pnpm run test
```

### Tests

CI builds the icon-explorer app for Android and iOS on every change to `packages/**` (except `packages/codemod`) or `apps/icon-explorer/**`. See [`.github/workflows/tests.yaml`](.github/workflows/tests.yaml) for the exact steps.

### Commit message convention

We follow the [conventional commits specification](https://www.conventionalcommits.org/en) for our commit messages:

- `fix`: bug fixes, e.g. fix crash due to deprecated method.
- `feat`: new features, e.g. add new method to the module.
- `refactor`: code refactor, e.g. migrate from class components to hooks.
- `docs`: changes into documentation, e.g. add usage example for the module.
- `test`: adding or updating tests, e.g. add unit tests for a font package.
- `chore`: tooling changes, e.g. change CI config.

Our pre-commit hooks verify that your commit message matches this format when committing.

### Linting and tests

We use TypeScript for type checking, Biome for linting and formatting the code, and [Jest](https://jestjs.io/) for testing.

The pre-commit hook runs knip and Biome (see [`lefthook.yml`](lefthook.yml)). It does not run tests, so run `pnpm run test` yourself before pushing.

### Publishing to npm

We use `nx` to make it easier to publish new versions. It handles common tasks like bumping version based on semver, creating tags and releases etc.

To publish new versions, run the GitHub Action [deploy.yaml](.github/workflows/deploy.yaml) ("Publish to NPM and Website"), which is triggered manually.

### Scripts

The `package.json` file contains various scripts for common tasks:

- `pnpm i`: setup project by installing dependencies.
- `pnpm run lint`: run all lint checks below.
- `pnpm run lint:types`: type-check files with TypeScript.
- `pnpm run lint:biome`: lint files with Biome.
- `pnpm run lint:knip`: lint files with knip.

### Sending a pull request

> **Working on your first pull request?** You can learn how from this _free_ series: [How to Contribute to an Open Source Project on GitHub](https://app.egghead.io/playlists/how-to-contribute-to-an-open-source-project-on-github).

When you're sending a pull request:

- Prefer small pull requests focused on one change.
- Verify that linters and tests are passing.
- Review the documentation to make sure it looks good.
- Describe what the change does and why, and link the issue it fixes.
- For pull requests that change the API or implementation, discuss with maintainers first by opening an issue.

### Font generation

All the font packages are automatically generated using a `yeoman` generator. This is driven by a `.yo-rc.json` file in the root of each font. For a step-by-step guide to creating a font package, see [docs/CREATE_FONT_PACKAGE.md](docs/CREATE_FONT_PACKAGE.md).

To make changes to common font files, edit the files in `packages/generator-react-native-vector-icons/src/app/templates/` and then at the root run:

```sh
# Generate all fonts
pnpm generate

# Generate a single font
pnpm generate ant-design
```

The generator requires:

- **Docker** — needed for SVG-based fonts (ant-design, entypo, evil-icons, feather, ionicons, octicons) which use `fontcustom` to compile SVGs into `.ttf` files.
- **FontAwesome Pro npm token** — needed for pro font packages. The token is read from your npm config (`//npm.fontawesome.com/:_authToken`).

After changing the generator templates, rebuild the generator before running `pnpm generate`:

```sh
cd packages/generator-react-native-vector-icons
pnpm prepare
```

### Custom font packages

Some packages (`icomoon`, `fontello`, `fontawesome5-pro`, `fontawesome6-pro` and all `fontawesome-pro-*` variants) have `copyCustomFonts: true` in their `.yo-rc.json`. These packages do not ship font files — users must provide them in a `rnvi-fonts/<package-name>/` directory in their app.

On iOS, the podspec copies fonts from `rnvi-fonts/` into the pod's `fonts/` directory during `pod install`. This is necessary because CocoaPods cannot resolve `s.resources` paths that traverse out of a symlinked pod directory (common in monorepos using pnpm/yarn workspaces).

### Testing pro fonts in the icon-explorer

The icon-explorer app needs FontAwesome Pro font files to test pro icon packages. These cannot be checked into git. To set them up:

```sh
cd apps/icon-explorer
pnpm fetch-pro-fonts
```

This downloads FontAwesome Pro v5 and v6 fonts and places them in `rnvi-fonts/fontawesome5-pro/` and `rnvi-fonts/fontawesome6-pro/`, renamed to match the filenames expected by each package.

### Font versioning

Font package versions are now independent of upstream font versions, and we track the mapping in the README.md of each font
