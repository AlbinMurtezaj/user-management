# User Management App — Expo SDK 54 (TypeScript, Full)

✅ Features
- List users (from https://jsonplaceholder.typicode.com/users)
- Client-side search (name/email)
- Details page (address, phone, website)
- Add user (local only) with validation
- Bonus: Redux Toolkit with update & delete

## Run (Windows/macOS/Linux)
```bash
npm install
npx expo start -c
```
- Press `w` for Web, or scan QR in Expo Go

## Versions (pinned)
- expo: ~54.0.0
- react-native: 0.75.3
- react: 18.2.0
- react-native-screens: ~3.31.1
- react-native-safe-area-context: 4.10.1
- @reduxjs/toolkit: ^2.2.3
- react-redux: ^9.1.2
- dev: babel-preset-expo ^10.0.2, @babel/core ^7.24.5, typescript ^5.4.0

## Config
- `app.json` has `"entryPoint": "./index.ts"` and `"web": {"output":"single"}` to avoid expo-router requirement.
- `babel.config.js` uses `babel-preset-expo`.
- TypeScript `tsconfig.json` included.
