// swift-tools-version: 6.0
// NOTE:This file was generated from packages/generator-react-native-vector-icons/src/app/templates
// If you're contributing to react-native-vector-icons, make the change there, otherwise it'll be lost

import PackageDescription

// Swift Package Manager support for React Native's SwiftPM autolinking.
// SwiftPM copies fonts/ into a resource bundle, not the main app bundle, so
// UIAppFonts cannot find them. ios/RNVIFontRegistration.m registers them.
let package = Package(
    name: "RNVectorIconsMaterialIcons",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RNVectorIconsMaterialIcons", targets: ["RNVectorIconsMaterialIcons"]),
    ],
    targets: [
        .target(
            name: "RNVectorIconsMaterialIcons",
            path: ".",
            sources: ["ios"],
            resources: [.copy("fonts")],
            publicHeadersPath: "ios",
            linkerSettings: [.linkedFramework("CoreText")]
        ),
    ]
)
