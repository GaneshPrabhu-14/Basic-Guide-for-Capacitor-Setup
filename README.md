# React + Vite + Capacitor

This project uses React and Vite for its web app and Capacitor to run it as a
native Android app. During development, Capacitor can load the app from Vite so
web changes appear in the Android Emulator without rebuilding the APK.

## Requirements

- Node.js and npm
- Android Studio with an Android Virtual Device (emulator) configured
- Android SDK platform tools (`adb`)

Run commands below from the project root.

## First-time Capacitor setup

If you are adding Capacitor to a Vite + React project that does not have it yet:

1. Install Capacitor:

   ```powershell
   npm install @capacitor/core
   npm install -D @capacitor/cli
   npx cap init
   ```

2. During initialization, choose an app name and a unique app ID, for example
   `com.example.app`. Set the web directory to `dist`.
3. Install Android support and create the native Android project:

   ```powershell
   npm install @capacitor/android
   npm run build
   npx cap add android
   ```

   Run `npx cap add android` only once. Skip these setup steps if Capacitor and
   the Android project are already present.

## Configure Vite for Android Emulator live reload

The emulator can reach services on the development computer at `10.0.2.2`.
Configure Vite to listen on all network interfaces, use a fixed port, and send
HMR WebSocket traffic to the same emulator address.

Keep any existing Vite plugins or project-specific settings, and add the
`server` configuration below to `vite.config.js`:

```js
server: {
  host: '0.0.0.0',
  port: 5173,
  strictPort: true,
  hmr: {
    host: '10.0.2.2',
    clientPort: 5173,
  },
},
```

For example, the configuration can be added to `defineConfig({...})` alongside
the existing `plugins` property.

## Point Capacitor to the Vite server

For development only, add a `server` block to `capacitor.config.json`. Keep your
actual app ID and name:

```json
{
  "appId": "com.example.app",
  "appName": "MyApp",
  "webDir": "dist",
  "server": {
    "url": "http://10.0.2.2:5173",
    "cleartext": true
  }
}
```

Android needs Internet access and cleartext HTTP enabled to connect to the
development server. In `android/app/src/main/AndroidManifest.xml`, ensure the
`<application>` element includes:

```xml
android:usesCleartextTraffic="true"
```

Also ensure the manifest includes this permission outside the `<application>`
element:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

After changing Capacitor configuration or native Android settings, sync the
project:

```powershell
npx cap sync android
```

## Install and start the Android app

1. Start Vite in a terminal and keep it open:

   ```powershell
   npm run dev:android
   ```

   This project has a `dev:android` script that runs Vite on `0.0.0.0`. You can
   alternatively use `npm run dev -- --host 0.0.0.0`.

2. In a second terminal, build, install, and launch the app:

   ```powershell
   npx cap run android
   ```

   If there is more than one device connected, select the Android Emulator. You
   can also target a known emulator explicitly:

   ```powershell
   npx cap run android --target emulator-5554
   ```

The first Android run builds and installs the native app. Leave Vite running
while you use the emulator.

## Daily live-reload workflow

1. Start Vite with `npm run dev:android`.
2. Open the installed app in the emulator.
3. Edit and save files in `src/`. Vite HMR should update the app automatically.
4. Keep the Vite terminal running. Do not start another Vite process on port
   `5173`.

You generally do not need to rebuild or reinstall the APK for React, CSS,
JavaScript, or web asset changes. Run `npx cap sync android` and rebuild/reinstall
when changing native Android configuration or adding/updating Capacitor plugins.

## Troubleshooting

### Vite says another process owns port 5173

This usually means Vite is already running. Check the existing terminal and use
that server rather than starting a second one. Verify it responds from the
development computer:

```powershell
curl.exe -I http://127.0.0.1:5173
```

If you intentionally stopped the server and it still cannot restart, inspect
the process using port `5173` before stopping it. Do not use Vite's
`--bypass-lock` option to work around an active server.

### The app cannot connect to Vite

- Confirm Vite is ready and listening on port `5173`.
- Confirm the Capacitor development URL is `http://10.0.2.2:5173`.
- Confirm `android:usesCleartextTraffic="true"` and the Internet permission are
  present in the Android manifest.
- After configuration changes, run `npx cap sync android`.
- If the emulator has restarted, verify it is connected with `adb devices` and
  reopen the installed app.

The emulator's `10.0.2.2` address is specific to the Android Emulator. For a
physical Android device, use your computer's LAN IP address instead; the phone
and computer must be on the same network, and the development server must be
reachable through the computer's firewall.

## Production APK

Do not ship an APK that points at the Vite development server. Before creating a
production build, remove the `server` block from `capacitor.config.json` and
remove the development-only `android:usesCleartextTraffic="true"` attribute
unless the production app has a specific need for HTTP.

Then build and sync the production web assets:

```powershell
npm run build
npx cap sync android
```

Build the release APK or app bundle from Android Studio or with your usual
release build process.
