# Offline Notes App 📝

A beautiful, modern offline notes app built with React Native that stores all data locally on your device.

## ✨ Features

- 📱 **100% Offline** - All notes stored locally using AsyncStorage
- 🎨 **10 Beautiful Colors** - Customize each note with vibrant colors
- 🔍 **Smart Search** - Find notes quickly by title or content
- ✏️ **Easy Editing** - Tap to edit, swipe to delete
- 💾 **Auto-save** - Never lose your work
- 🎯 **Word Count** - Track your writing progress
- 🔄 **Pull to Refresh** - Stay synced
- 🎭 **Smooth Animations** - Native feel with gesture support
- 📊 **Smart Timestamps** - Relative time display (e.g., "2h ago")

## 🚀 Installation

Since you already have the dependencies, just create the file structure:

```bash
mkdir -p src/{components,screens,navigation,utils,constants}
```

Then add all the files above to your project.

## 📱 Usage

1. **Create a Note**: Tap the floating + button
2. **Edit a Note**: Tap on any note card
3. **Delete a Note**: Swipe left on a note card
4. **Search Notes**: Use the search bar at the top
5. **Change Color**: Select from 10 beautiful colors when editing
6. **Save**: Changes are saved automatically when you go back

## 🎨 Color Palette

- Light Pink, Peach, Yellow
- Lime, Mint, Cyan
- Purple, Magenta, Coral, Sky Blue

## 📦 File Structure

```
src/
├── components/
│   ├── ColorPicker.jsx
│   ├── EmptyState.jsx
│   ├── NoteCard.jsx
│   └── SearchBar.jsx
├── screens/
│   ├── NotesListScreen.jsx
│   └── NoteEditorScreen.jsx
├── navigation/
│   └── AppNavigator.jsx
├── utils/
│   └── storage.js
└── constants/
    └── colors.js
```

## 🛠️ Technical Details

- **Storage**: AsyncStorage for persistent local data
- **Navigation**: React Navigation (Native Stack)
- **Gestures**: React Native Gesture Handler
- **Icons**: React Native Vector Icons (Ionicons)
- **Platform**: iOS & Android

## 🎯 Run the App

```bash
# For iOS
npm run ios

# For Android
npm run android
```

## 📝 Notes Storage Format

```javascript
{
  id: "unique-id",
  title: "Note Title",
  content: "Note content...",
  color: "#FFE5E5",
  createdAt: 1698372847000,
  updatedAt: 1698372847000,
  timestamp: 1698372847000
}
```

## 🤝 Created by @valorax640

Built with ❤️ using React Native