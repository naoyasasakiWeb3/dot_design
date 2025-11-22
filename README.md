# Retro Game Design Template

A React Native (Expo) application template with a retro 8-bit/16-bit game aesthetic, designed for elementary school students.

## Features

- **Retro Design System**: Custom pixel fonts, neon colors, and 8-bit style components.
- **Navigation**: File-based routing with `expo-router` (Tabs, Stack, Modal).
- **Components**: Reusable `PixelButton`, `RetroCard`, and more.
- **TypeScript**: Fully typed codebase.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the App**
   ```bash
   npx expo start
   ```

3. **Open on iOS**
   - Press `i` in the terminal to open in iOS Simulator.
   - Or scan the QR code with the Expo Go app on your iPhone.

## Project Structure

- `app/`: Screens and navigation (Expo Router).
- `components/ui/`: Reusable UI components (`PixelButton`, `RetroCard`).
- `constants/`: Theme definitions (Colors, Fonts).
- `assets/`: Images and fonts.

## Customization

- **Colors**: Edit `constants/Colors.ts` to change the palette.
- **Fonts**: The app uses "Press Start 2P" from Google Fonts.

## License

MIT
