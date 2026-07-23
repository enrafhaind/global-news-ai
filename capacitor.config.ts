import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.globalnewsai',
  appName: 'Global News AI',
  webDir: 'www',
  server: {
    // The app is SSR (TanStack Start). The APK loads the live published site
    // inside a WebView. Replace with your custom domain after connecting one.
    url: 'https://id-preview--a0d45a56-24ac-482a-aaa5-4f53181c5028.lovable.app',
    cleartext: false,
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#1a1a1a',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#1a1a1a',
      androidSplashResourceName: 'splash',
      showSpinner: false,
    },
  },
};

export default config;
