# Setup guide for React Native Apps

> If you use Expo, please follow [this guide](./SETUP-EXPO.md) instead. This guide applies to vanilla React Native apps only.


### Android

1. Rebuild your app. No extra steps needed for Android.

### iOS

> [!TIP]
> You will need to follow these instructions any time you add a new font

1. To use the icon packages you previously installed on iOS, run:

```sh
npx rnvi-update-plist package.json ios/AppName/Info.plist
```

2. Open `ios/AppName/Info.plist` and verify that the property called **Fonts provided by application** (or **UIAppFonts** if opening the file in a text editor) is present and contains the expected entries. For example:

<details>
<summary>Example of UIAppFonts entries in Info.plist</summary>

```xml
    <key>UIAppFonts</key>
    <array>
      <string>FontAwesome6_Solid.ttf</string>
      <string>RNVectorIconsFontAwesome6_RNVectorIconsFontAwesome6.bundle/fonts/FontAwesome6_Solid.ttf</string>
      <string>Octicons.ttf</string>
      <string>RNVectorIconsOcticons_RNVectorIconsOcticons.bundle/fonts/Octicons.ttf</string>
    </array>
```
</details>


3. Run `pod install` in the ios directory
```sh
cd ios && pod install
```

4. Rebuild your app. With CocoaPods, open and build `ios/AppName.xcworkspace`.

### iOS with Swift Package Manager

React Native 0.89 and later can link native modules with Swift Package Manager (`npx react-native spm`). All icon packages and `@react-native-vector-icons/get-image` support it.

1. Add the fonts to `Info.plist`:

```sh
npx rnvi-update-plist package.json ios/AppName/Info.plist
```

`UIAppFonts` paths are relative to the app bundle, and the two tools put a font in different places:

- CocoaPods copies it to the app root: `FontAwesome6_Solid.ttf`
- Swift Package Manager copies it into a resource bundle: `RNVectorIconsFontAwesome6_RNVectorIconsFontAwesome6.bundle/fonts/FontAwesome6_Solid.ttf`

The command adds both entries for each font. iOS skips an entry if its file does not exist, so the same `Info.plist` works with CocoaPods and Swift Package Manager.

2. Link the packages. Run `npx react-native spm add` for a new setup, or `npx react-native spm add --deintegrate` to move from CocoaPods. These commands also copy the fonts of the packages in step 3. Run `npx react-native spm update` after you add or remove a package. With Swift Package Manager, open and build `ios/AppName.xcodeproj`, not the `.xcworkspace`. To go back to CocoaPods, run `npx react-native spm deinit`, then `pod install`.

3. If you use a package with your own font files (`fontello`, `icomoon` or a Font Awesome Pro package), run these commands each time you change the fonts in `rnvi-fonts/`:

```sh
npx rnvi-update-plist package.json ios/AppName/Info.plist
npx react-native spm update
```

The second command copies the fonts into a Swift package in `ios/build/react-native-vector-icons/`, as `pod install` copies them for CocoaPods. When you remove a font, also remove its two entries from `Info.plist`. `rnvi-update-plist` lists them as `Extra`. If you build without `spm update`, the build updates the Swift package, but the app gets the new fonts only from the next build.

4. Rebuild your app

### macOS

This needs more work, see details in [#1624](https://github.com/oblador/react-native-vector-icons/issues/1624)

### Windows

#### New architecture

Windows looks the icon's font up by its family name among the fonts registered with it, so register each font with your app package:

1. Copy the needed fonts from `node_modules/@react-native-vector-icons/<package>/fonts/*` to your app package's `Assets/Fonts/` folder and include them in the package as content.
2. Register them in your `Package.appxmanifest`, inside `<Application>`:

```xml
<Package
  ...
  xmlns:uap4="http://schemas.microsoft.com/appx/manifest/uap/windows10/4"
  IgnorableNamespaces="... uap4">
  ...
      <Extensions>
        <uap4:Extension Category="windows.sharedFonts">
          <uap4:SharedFonts>
            <uap4:Font File="Assets\Fonts\Feather.ttf" />
          </uap4:SharedFonts>
        </uap4:Extension>
      </Extensions>
```

3. Rebuild your project

An icon set whose font family differs from its PostScript name needs `fontFamily` passed to `createIconSet` (see [Custom Fonts](../README.md#custom-fonts)).

#### Old architecture

1. Copy the needed fonts from `node_modules/react-native-vector-icons/Fonts/*` to `windows/<Project>/Assets/*`
2. Open your solution on Visual Studio, right click on Assets, add Add Assets, then select your fonts, save and quit Visual Studio.
3. Rebuild your project
