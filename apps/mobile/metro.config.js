const { getDefaultConfig } = require("expo/metro-config");
const config = getDefaultConfig(__dirname);
// React Three Fiber's native renderer loads Three through require(). Share the
// same instance with ESM imports and the geometry helpers on both platforms.
config.resolver.resolveRequest = (context, name, platform) =>
  name === "three" && (platform === "ios" || platform === "android")
    ? { filePath: require.resolve("three"), type: "sourceFile" }
    : context.resolveRequest(context, name, platform);
module.exports = config;
