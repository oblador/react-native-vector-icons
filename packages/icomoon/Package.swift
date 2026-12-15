// swift-tools-version: 6.0
// NOTE:This file was generated from packages/generator-react-native-vector-icons/src/app/templates
// If you're contributing to react-native-vector-icons, make the change there, otherwise it'll be lost

import PackageDescription

// Swift Package Manager support for React Native's SwiftPM autolinking.
// SwiftPM copies fonts/ into RNVectorIconsIcomoon_RNVectorIconsIcomoon.bundle.
// rnvi-update-plist adds those paths to UIAppFonts.
let package = Package(
    name: "RNVectorIconsIcomoon",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RNVectorIconsIcomoon", targets: ["RNVectorIconsIcomoon"]),
    ],
    targets: [
        .target(
            name: "RNVectorIconsIcomoon",
            path: ".",
            sources: ["ios"],
            resources: [.copy("fonts")],
            publicHeadersPath: "ios"
        ),
    ]
)
