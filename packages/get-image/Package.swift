// swift-tools-version: 6.0
import PackageDescription

// Swift Package Manager support for React Native's SwiftPM autolinking.
// The autolinker resolves the React Native packages relative to
// build/generated/autolinking/libs/RNVectorIconsGetImage in the app.
let package = Package(
    name: "RNVectorIconsGetImage",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RNVectorIconsGetImage", targets: ["RNVectorIconsGetImage"]),
    ],
    dependencies: [
        .package(name: "ReactNative", path: "../../../../xcframeworks"),
        .package(name: "React-GeneratedCode", path: "../../../ios"),
    ],
    targets: [
        .target(
            name: "RNVectorIconsGetImage",
            dependencies: [
                .product(name: "ReactHeaders", package: "ReactNative"),
                .product(name: "ReactNativeHeaders", package: "ReactNative"),
                .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
                .product(name: "ReactAppHeaders", package: "React-GeneratedCode"),
            ],
            path: "ios",
            publicHeadersPath: ".",
            cxxSettings: [
                .define("RCT_NEW_ARCH_ENABLED", to: "1"),
                .define("DEBUG", .when(configuration: .debug)),
                .define("NDEBUG", .when(configuration: .release)),
            ],
            linkerSettings: [
                .linkedFramework("UIKit"),
                .linkedFramework("ImageIO"),
            ]
        ),
    ],
    cxxLanguageStandard: .cxx20
)
