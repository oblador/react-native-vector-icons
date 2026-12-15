// NOTE:This file was generated from packages/generator-react-native-vector-icons/src/app/templates
// If you're contributing to react-native-vector-icons, make the change there, otherwise it'll be lost

#import <CoreText/CoreText.h>
#import <Foundation/Foundation.h>

// Compiled only by SwiftPM. CocoaPods copies the fonts into the main bundle,
// where UIAppFonts registers them.
__attribute__((constructor)) static void RNVIRegisterFonts(void)
{
  NSArray<NSURL *> *urls = [SWIFTPM_MODULE_BUNDLE URLsForResourcesWithExtension:@"ttf" subdirectory:@"fonts"];
  if (urls.count > 0) {
    CTFontManagerRegisterFontURLs((__bridge CFArrayRef)urls, kCTFontManagerScopeProcess, false, nil);
  }
}
