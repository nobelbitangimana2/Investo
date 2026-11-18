/**
 * Expo config plugin: signs Android release builds with the Investo upload key.
 *
 * Credentials are read at Gradle time, in this order:
 *   1. Environment variables (CI): INVESTO_KEYSTORE_PATH, INVESTO_KEYSTORE_PASSWORD,
 *      INVESTO_KEY_ALIAS, INVESTO_KEY_PASSWORD
 *   2. mobile/credentials/keystore.properties (local machine, git-ignored)
 * If neither is present, the release build falls back to the debug key.
 */
const { withAppBuildGradle } = require('@expo/config-plugins');

const SIGNING_BLOCK = `
        release {
            def investoProps = new Properties()
            def investoPropsFile = rootProject.file('../credentials/keystore.properties')
            if (investoPropsFile.exists()) {
                investoPropsFile.withInputStream { investoProps.load(it) }
            }
            def ksPath = System.getenv('INVESTO_KEYSTORE_PATH') ?: (investoProps['storeFile'] ? rootProject.file('../credentials/' + investoProps['storeFile']).absolutePath : null)
            if (ksPath) {
                storeFile file(ksPath)
                storePassword System.getenv('INVESTO_KEYSTORE_PASSWORD') ?: investoProps['storePassword']
                keyAlias System.getenv('INVESTO_KEY_ALIAS') ?: investoProps['keyAlias']
                keyPassword System.getenv('INVESTO_KEY_PASSWORD') ?: investoProps['keyPassword']
            }
        }`;

function applyReleaseSigning(gradle) {
  if (gradle.includes('INVESTO_KEYSTORE_PATH')) return gradle;

  // 1. Add a "release" signing config next to the default "debug" one
  gradle = gradle.replace(/signingConfigs\s*\{/, (m) => `${m}${SIGNING_BLOCK}`);

  // 2. Make the release build type use it (when credentials exist)
  gradle = gradle.replace(
    /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig\s+signingConfigs\.debug/,
    '$1signingConfig signingConfigs.release.storeFile ? signingConfigs.release : signingConfigs.debug',
  );

  return gradle;
}

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (cfg) => {
    cfg.modResults.contents = applyReleaseSigning(cfg.modResults.contents);
    return cfg;
  });
};
module.exports.applyReleaseSigning = applyReleaseSigning;
