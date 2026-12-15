// swift-tools-version: 6.0
// NOTE:This file was generated from packages/generator-react-native-vector-icons/src/app/templates
// If you're contributing to react-native-vector-icons, make the change there, otherwise it'll be lost

import PackageDescription

// Swift Package Manager support for React Native's SwiftPM autolinking.
// SwiftPM copies fonts/ into RNVectorIconsFontAwesomeProSharpDuotoneSolid_RNVectorIconsFontAwesomeProSharpDuotoneSolid.bundle.
// rnvi-update-plist adds those paths to UIAppFonts.
let package = Package(
    name: "RNVectorIconsFontAwesomeProSharpDuotoneSolid",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RNVectorIconsFontAwesomeProSharpDuotoneSolid", targets: ["RNVectorIconsFontAwesomeProSharpDuotoneSolid"]),
    ],
    targets: [
        .target(
            name: "RNVectorIconsFontAwesomeProSharpDuotoneSolid",
            path: ".",
            sources: ["ios"],
            resources: [.copy("fonts")],
            publicHeadersPath: "ios"
        ),
    ]
)
