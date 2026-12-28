# Corenna canary: Bolt

Corenna builds this branch every day through its own product, the same way a customer's build runs,
so a change in Vite, Capacitor, Gradle or GitHub's build machines breaks this build before it breaks
a customer's.

It is the starter app Bolt begins every project from (`bolt-vite-react-ts` in
[stackblitz/starters](https://github.com/stackblitz/starters), MIT License, Copyright (c) 2023
StackBlitz), unchanged except for this file. It has no Capacitor setup: the build adds it, as it does
for customers' web apps. Please keep it that way.

More about Corenna: https://corenna.dev
