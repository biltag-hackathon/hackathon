export default {
  output: "export",
  devIndicators: false,
  transpilePackages: ["@esitai/shared"],
  // Dev server only: lets a second local address (another sign-in) load the app.
  allowedDevOrigins: ["127.0.0.1"],
};
