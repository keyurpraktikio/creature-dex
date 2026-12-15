# CreatureDex

CreatureDex is a React Native Pokémon browser powered by the [PokéAPI](https://pokeapi.co/).

## Features

- Browse Pokémon in a two-column home screen grid.
- Load additional Pokémon as the list is scrolled.
- Tap a Pokémon card to open its detail screen.
- Fetch detailed Pokémon data using the selected Pokémon's `url` from PokéAPI.
- Display official high-resolution artwork, name, ID, types, stats, abilities, height, and weight.
- Show loading and error states on the detail screen.

## Project structure

```text
src/
├── components/
│   ├── atoms/          # AppImage, AppText, Loader
│   └── organisms/      # PokemonCard
├── navigation/         # Root navigator and route types
├── screens/
│   ├── Home/            # Pokémon list screen
│   └── Details/         # Pokémon detail screen
├── services/            # PokéAPI requests
├── types/               # Shared TypeScript models
└── utils/               # Shared helpers, such as artwork URLs
```

## Requirements

- Node.js `>= 22.11.0`
- React Native development environment configured for Android and/or iOS
- Android Studio and an emulator/device for Android
- Xcode and CocoaPods for iOS

## Getting started

Install dependencies:

```sh
npm install
```

Start Metro:

```sh
npm start
```

Run on Android:

```sh
npm run android
```

Run on iOS:

```sh
bundle install
bundle exec pod install
npm run ios
```

## Testing and linting

```sh
npm test
npm run lint
```

## API behavior

The home screen requests a paginated list from:

```text
https://pokeapi.co/api/v2/pokemon?limit=20
```

When a card is selected, the app requests the detail endpoint provided by the list response, for example:

```text
https://pokeapi.co/api/v2/pokemon/1/
```

PokéAPI returns height in decimeters and weight in hectograms. CreatureDex converts these values to meters and kilograms before displaying them.

## Main entry points

- [App.tsx](./App.tsx) — application entry point.
- [RootNavigator.tsx](./src/navigation/RootNavigator.tsx) — Home and Details navigation.
- [HomeScreen.tsx](./src/screens/Home/HomeScreen.tsx) — Pokémon list and pagination.
- [DetailsScreen.tsx](./src/screens/Details/DetailsScreen.tsx) — selected Pokémon details.
