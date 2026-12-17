## 14.0.2 (2026-12-17)

### 🩹 Fixes

- **windows:** ask for the font family on the new architecture ([#1936](https://github.com/oblador/react-native-vector-icons/pull/1936))
- hide unlabelled icons from screen readers ([#1935](https://github.com/oblador/react-native-vector-icons/pull/1935))

### ❤️ Thank You

- Bron Davies @brondavies
- Claude Opus 5.5
- Vojtech Novak @vonovak

## 14.0.1 (2026-12-17)

### 🚀 Features

- **ios:** support Swift Package Manager autolinking ([#1934](https://github.com/oblador/react-native-vector-icons/pull/1934))

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 14.0.1

### ❤️ Thank You

- Claude Opus 5.5
- Vojtech Novak @vonovak

# 14.0.0 (2026-10-19)

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 14.0.0

## 13.0.4 (2026-10-12)

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 13.0.2

## 13.0.3 (2026-09-07)

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 13.0.1

## 13.0.2 (2026-08-20)

### 🩹 Fixes

- resolve asset registry on react-native 0.87 ([#1924](https://github.com/oblador/react-native-vector-icons/pull/1924), [#1923](https://github.com/oblador/react-native-vector-icons/issues/1923))

### ❤️ Thank You

- Claude Opus 5 (1M context)
- Vojtech Novak @vonovak

## 13.0.1 (2026-05-24)

### 🩹 Fixes

- icons did not render on expo web ([#1916](https://github.com/oblador/react-native-vector-icons/pull/1916))

### ❤️ Thank You

- Vojtech Novak @vonovak

# 13.0.0 (2026-03-26)

### 🚀 Features

- ⚠️  refactor getImageSource implementation ([#1891](https://github.com/oblador/react-native-vector-icons/pull/1891))

### ⚠️  Breaking Changes

- refactor getImageSource implementation  ([#1891](https://github.com/oblador/react-native-vector-icons/pull/1891))
  changed return value of getImageSource and getImageSourceSync

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 13.0.0

### ❤️ Thank You

- Vojtech Novak @vonovak

## 12.4.2 (2026-03-17)

### 🩹 Fixes

- simplify createIconSourceCache and remove error caching ([#1883](https://github.com/oblador/react-native-vector-icons/pull/1883))

### ❤️ Thank You

- Vojtech Novak

## 12.4.1 (2026-03-10)

### 🩹 Fixes

- make expo modules detection lazy ([#1867](https://github.com/oblador/react-native-vector-icons/pull/1867))

### ❤️ Thank You

- Vojtech Novak @vonovak

## 12.4.0 (2025-11-01)

### 🩹 Fixes

- allow string values in glyphmap ([#1850](https://github.com/oblador/react-native-vector-icons/pull/1850))

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 12.3.0

### ❤️ Thank You

- Vojtech Novak @vonovak

## 12.3.1 (2025-10-21)

### 🩹 Fixes

- supported node version range ([#1840](https://github.com/oblador/react-native-vector-icons/pull/1840))
- correct required node version ([#1837](https://github.com/oblador/react-native-vector-icons/pull/1837))

### ❤️ Thank You

- Vojtech Novak @vonovak

## 12.3.0 (2025-08-03)

### 🩹 Fixes

- remove @react-native-commmunity/cli as a dependency ([#1812](https://github.com/oblador/react-native-vector-icons/pull/1812))

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 12.2.0

### ❤️ Thank You

- John Ferlito @johnf

## 12.2.0 (2025-07-20)

### 🚀 Features

- allow dynamic font loading with expo on web ([#1807](https://github.com/oblador/react-native-vector-icons/pull/1807))

### ❤️ Thank You

- Vojtech Novak @vonovak

## 12.1.0 (2025-07-12)

### 🚀 Features

- allow using expo font for getImageSource ([#1788](https://github.com/oblador/react-native-vector-icons/pull/1788))

### 🧱 Updated Dependencies

- Updated @react-native-vector-icons/get-image to 12.1.0

### ❤️ Thank You

- Vojtech Novak @vonovak

## 12.0.2 (2025-06-15)

### 🩹 Fixes

- new Ion Icons (no font changes) ([#1774](https://github.com/oblador/react-native-vector-icons/pull/1774))

### ❤️ Thank You

- John Ferlito @johnf

## 12.0.1 (2025-06-15)

### 🩹 Fixes

- remove @fortawesome repo leakage ([#1767](https://github.com/oblador/react-native-vector-icons/pull/1767))
- convert directory scripts to typescript ([#1765](https://github.com/oblador/react-native-vector-icons/pull/1765))
- updated incorrect backlink in the Changelog. ([a2b967c](https://github.com/oblador/react-native-vector-icons/commit/a2b967c))
- **ionicons:** upgrade Ionicons to 8.0.8 ([#1742](https://github.com/oblador/react-native-vector-icons/pull/1742))
- **common:** use postscript name for font family on the web #1737 ([#1740](https://github.com/oblador/react-native-vector-icons/pull/1740), [#1737](https://github.com/oblador/react-native-vector-icons/issues/1737))

### ❤️ Thank You

- John Ferlito @johnf
- Md. Jayed Hasan @JayedHasan232

# 12.0.0 (2025-05-04)

With v12.0 you can remove `@react-native-vector-icons/common` from your `package.json` - unless you use it directly.

### 🚀 Features

- ⚠️  make font packages responsible for font copying ([#1711](https://github.com/oblador/react-native-vector-icons/pull/1711))
- add lucide icon ([#1702](https://github.com/oblador/react-native-vector-icons/pull/1702))

### 🩹 Fixes

- make the extra font warning yellow ([#1707](https://github.com/oblador/react-native-vector-icons/pull/1707))
- upgrade octicons to 19.14.0 ([#1691](https://github.com/oblador/react-native-vector-icons/pull/1691))
- upgrade fontawesome6 to 6.7.2 ([#1690](https://github.com/oblador/react-native-vector-icons/pull/1690))

### ⚠️  Breaking Changes

- ⚠️  make font packages responsible for font copying ([#1711](https://github.com/oblador/react-native-vector-icons/pull/1711))

### ❤️ Thank You

- Chanphirom Sok @chanphiromsok
- John Ferlito @johnf
