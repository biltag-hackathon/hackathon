// Pilot builds reach the local backend and Supabase over plain http (127.0.0.1 via
// adb reverse, or a LAN address). Release builds block that unless it is allowed.
const { withAndroidManifest } = require("expo/config-plugins");

module.exports = (config) =>
  withAndroidManifest(config, (c) => {
    c.modResults.manifest.application[0].$["android:usesCleartextTraffic"] = "true";
    return c;
  });
