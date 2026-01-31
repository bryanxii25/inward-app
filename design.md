# Inward - Mobile App Design Plan

## Overview
Inward is a personal self-reflective daily journaling application that encourages users to document their daily experiences through text, voice, and video entries. The app promotes mindfulness and self-reflection with a clean, calming interface.

---

## Screen List

1. **Home Screen** - Main entry point showing today's entry status and quick action buttons
2. **New Entry Screen** - Create a new journal entry (text, voice, or video)
3. **Text Entry Screen** - Write a text journal entry with optional title
4. **Voice Entry Screen** - Record and playback audio journal entries
5. **Video Entry Screen** - Record and playback video journal entries
6. **Entries List Screen** - Browse all past journal entries by date
7. **Entry Detail Screen** - View a single entry (text, audio, or video) with edit/delete options
8. **Settings Screen** - App preferences, theme, privacy settings

---

## Primary Content and Functionality

### Home Screen
- **Header**: "Today's Reflection" with current date
- **Content**: 
  - Display status of today's entry (empty, in progress, completed)
  - Show a brief preview of today's entry if exists
  - Quick stat: "Entries this week: X"
- **Actions**:
  - Large primary button: "Start New Entry"
  - Secondary buttons: "View Past Entries", "Settings"
  - Quick action cards for entry types (Text, Voice, Video)

### New Entry Screen
- **Header**: "How would you like to reflect today?"
- **Content**: Three prominent cards for entry type selection
  - Text Entry (pencil icon)
  - Voice Entry (microphone icon)
  - Video Entry (camera icon)
- **Actions**: Each card navigates to the respective entry screen

### Text Entry Screen
- **Header**: "Write Your Thoughts"
- **Content**:
  - Title input field (optional, placeholder: "Give your entry a title...")
  - Large text area for journal content (placeholder: "What's on your mind today?")
  - Character count indicator
- **Actions**:
  - "Save Entry" button (primary)
  - "Cancel" button (secondary)
  - "Clear" option (tertiary)

### Voice Entry Screen
- **Header**: "Record Your Thoughts"
- **Content**:
  - Large circular record button (animated when recording)
  - Timer display showing recording duration
  - Waveform visualization (optional visual feedback)
  - Playback controls for reviewing the recording
  - Duration display of recorded audio
- **Actions**:
  - Record/Stop button (primary, large)
  - Play/Pause button (for playback)
  - "Save Entry" button
  - "Discard & Retry" button

### Video Entry Screen
- **Header**: "Record Your Reflection"
- **Content**:
  - Camera preview area
  - Recording indicator (red dot + timer)
  - Playback preview of recorded video
- **Actions**:
  - Record/Stop button (primary, large)
  - Play/Pause button (for playback)
  - "Save Entry" button
  - "Discard & Retry" button

### Entries List Screen
- **Header**: "Your Reflections"
- **Content**:
  - Chronological list of all entries (newest first)
  - Each entry shows:
    - Date and time
    - Entry type icon (text, voice, video)
    - Preview text (for text entries) or "Voice Entry" / "Video Entry" label
    - Time ago indicator (e.g., "2 days ago")
- **Actions**:
  - Tap entry to view details
  - Search/filter by date (optional)

### Entry Detail Screen
- **Header**: Date and entry type
- **Content**:
  - Full entry content (text, audio player, or video player)
  - Title (if exists)
  - Full timestamp
- **Actions**:
  - "Edit" button
  - "Delete" button (with confirmation)
  - "Share" button (optional)
  - Back button

### Settings Screen
- **Header**: "Settings"
- **Content**:
  - Theme toggle (Light/Dark/Auto)
  - Notification preferences
  - Privacy & Data section
  - About & Version
- **Actions**: Toggle switches and navigation options

---

## Key User Flows

### Flow 1: Create a Text Entry
1. User opens app → Home Screen
2. Taps "Start New Entry" → New Entry Screen
3. Selects "Text Entry" → Text Entry Screen
4. Types title and content
5. Taps "Save Entry" → Entry saved, returns to Home Screen
6. Entry appears in Entries List

### Flow 2: Create a Voice Entry
1. User opens app → Home Screen
2. Taps "Start New Entry" → New Entry Screen
3. Selects "Voice Entry" → Voice Entry Screen
4. Taps record button, speaks reflection
5. Taps stop button → Playback preview available
6. Taps "Save Entry" → Entry saved, returns to Home Screen

### Flow 3: Create a Video Entry
1. User opens app → Home Screen
2. Taps "Start New Entry" → New Entry Screen
3. Selects "Video Entry" → Video Entry Screen
4. Taps record button, records video reflection
5. Taps stop button → Playback preview available
6. Taps "Save Entry" → Entry saved, returns to Home Screen

### Flow 4: View Past Entry
1. User opens app → Home Screen
2. Taps "View Past Entries" → Entries List Screen
3. Scrolls and finds desired entry
4. Taps entry → Entry Detail Screen
5. Views/plays entry content
6. Can edit or delete from this screen

### Flow 5: Edit Entry
1. User on Entry Detail Screen
2. Taps "Edit" button
3. Modifies content (text, audio, or video)
4. Taps "Save Entry" → Changes saved

---

## Color Choices

**Primary Brand Colors:**
- **Primary Accent**: `#4A90E2` (Calm Blue) - Used for buttons, highlights, and key interactions
- **Background**: `#FFFFFF` (Light) / `#0F1419` (Dark) - Screen backgrounds
- **Surface**: `#F5F7FA` (Light) / `#1A1F2E` (Dark) - Cards and elevated surfaces
- **Text Primary**: `#1A1A1A` (Light) / `#FFFFFF` (Dark) - Main text
- **Text Secondary**: `#666666` (Light) / `#B0B0B0` (Dark) - Secondary text
- **Border**: `#E0E0E0` (Light) / `#333333` (Dark) - Dividers and borders
- **Success**: `#27AE60` (Green) - Confirmation and success states
- **Warning**: `#F39C12` (Orange) - Warnings and alerts
- **Error**: `#E74C3C` (Red) - Errors and destructive actions

**Rationale**: The color palette is designed to feel calm, introspective, and supportive of self-reflection. The blue accent promotes focus and serenity, while the neutral backgrounds minimize visual noise and allow content to shine.

---

## Design Principles

1. **Simplicity**: Minimal UI elements, focus on content and reflection
2. **Accessibility**: Large touch targets, clear visual hierarchy, good contrast
3. **One-Handed Usage**: All interactive elements within thumb reach
4. **Encouragement**: Positive language and visual feedback to motivate daily journaling
5. **Privacy-First**: Entries are stored locally by default; no distracting notifications or sharing prompts
6. **Responsive**: Adapts gracefully to different screen sizes and orientations
