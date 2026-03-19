# For Akshaya

## Current State
A full 16-scene interactive love story app already exists in App.tsx. It includes cinematic opening, chat simulation, thought mode, eye moment, time freeze, day/night transition, progress bar, love game, heartbeat mode, secret message, time counter, private chat space, build-up, final confession, final message, and ending scene.

## Requested Changes (Diff)

### Add
- Password-protected entry screen (before scene 1) with password 'akshayaashwin'
- Romantic unlock animation on correct password entry
- Message after correct entry: 'I knew it would be you… welcome ❤️'
- Playful/emotional messages for wrong password attempts
- After successful unlock display: 'You didn't just enter a password… you unlocked my heart ❤️' before continuing

### Modify
- Main app entry flow to check password before showing content

### Remove
- Nothing

## Implementation Plan
1. Add a PasswordScreen component with styled input, submit button
2. Show romantic unlock animation + messages on correct password
3. Show playful wrong-password messages on incorrect attempts
4. Gate the rest of the app behind password state
