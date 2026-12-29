# still.

> There is grace for today.

Still is a Christian app for moments when anxiety feels heavy or prayer is hard to put into words. It offers a quiet place to check in, take a breath, and spend a little time with God. Inspired by Psalm 46:10, Still is built for Android and iOS.

## What's in Still

- **Be Still** starts with “How is your heart today?” Choose what feels closest and read a short encouragement, a Bible verse, and an optional prayer. The Anxious and Overwhelmed responses also offer a breathing pause that brings you back to your reading.
- **Scripture** offers short devotionals with a verse in context, a reflection question, and an optional prayer. The featured reading is also available from Home.
- **Breathe** guides you through a one-minute session with gentle visual and written cues. You can pause, resume, or stop, and open the daily prayer whenever you like.
- **Reflect** lets you look back at the moods you choose to save. Tap a day in the calendar or a recent check-in to revisit its verse. Changing your saved mood updates that day's entry.

The core readings and prayers are available offline. Mood history is saved on the device through Expo SecureStore when you choose **Save for today**. Still supports light and dark themes, scalable text, and the device's Reduce Motion setting.

## Run locally

You'll need Git, [Node.js LTS](https://nodejs.org/), and an [Expo Go](https://expo.dev/go) version compatible with Expo SDK 58.

```sh
git clone https://github.com/Paulrod20/still-rn.git
cd still-rn
npm ci
npm start -- --go
```

Connect your phone and computer to the same Wi-Fi, then scan the terminal QR code. On Android, scan from Expo Go. On iPhone, use the Camera app. See [Expo's device setup guide](https://docs.expo.dev/get-started/start-developing/) for connection and sign-in help.

Run the project checks from the repo root:

```sh
npm run typecheck
npm run lint
```

## Project structure

Still uses React Native, Expo Router, and strict TypeScript. Shared components and theme tokens keep the Android and iOS screens consistent.

| Directory | What you'll find |
| --- | --- |
| `src/app` | File-based routes and navigation layouts |
| `src/features` | Screens and logic for Home, check-ins, Scripture, Breathe, and Reflect |
| `src/components` | Shared layout, navigation, and UI components |
| `src/content` | Scripture readings, reflections, prayers, and screen copy |
| `src/theme` | Light and dark palettes, mood colors, and spacing |

See the [vision](VISION.md), [design guide](DESIGN.md), and [roadmap](ROADMAP.md) for more about the project.

Scripture quotations use the [World English Bible Classic](https://ebible.org/eng-web/).
