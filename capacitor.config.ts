import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.letnix.app',
  appName: 'Letnix',
  webDir: 'out',
  server: {
    // We point to the production URL to ensure Next.js Server Actions
    // and dynamic Firebase session persistence work seamlessly.
    url: 'https://letnix.com',
    allowNavigation: ['letnix.com', '*.letnix.com']
  },
  ios: {
    contentInset: 'always'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#ffffff",
      showSpinner: true,
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#3b82f6"
    }
  }
};

export default config;
