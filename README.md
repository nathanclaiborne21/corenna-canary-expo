# Corenna canary: Expo

Corenna builds this app every day through its own product, the same way a customer's build runs,
so a change in Expo, React Native, Gradle or GitHub's build machines breaks this build before it
breaks a customer's.

It is Expo's default app template (SDK 58, Expo Router), unchanged, with no `android/` or `ios/`
folder: the build creates them with `npx expo prebuild`, as it does for customers' Expo apps.
Please keep it that way.

More about Corenna: https://corenna.dev
