const isExample = process.env.EXPO_EXAMPLE === '1';

/** @type {import('expo/config').ExpoConfig} */
const config = {
  name: isExample ? 'Expo Scaffold Example' : 'expo_scaffold',
  slug: 'expo_scaffold',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: isExample ? 'expo-scaffold-example' : 'exposcaffold',
  userInterfaceStyle: 'automatic',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.exposcaffold.app',
  },
  android: {
    package: 'com.exposcaffold.app',
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    bundler: 'metro',
    output: 'server',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    [
      'expo-router',
      {
        root: isExample ? './example/app' : './app',
      },
    ],
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
};

module.exports = config;
