# Gym Workout App

A beginner-friendly web app for displaying workout routines, recording exercise weights, and starting rest timers.

## Current Features

- Four workout days:
  - Monday: Upper A
  - Tuesday: Lower A
  - Thursday: Upper B
  - Friday: Lower B
- Day selector buttons.
- Exercise name, affected muscles, sets/repetitions, rest time, and weight input.
- Weight inputs with a `kg` unit label.
- Separate weight storage for every workout day.
- Rest timers for every exercise.
- Dark mobile-friendly layout.
- PWA metadata and icon.
- Service worker caching for the app files.

## Project Files

- `index.html` creates the page structure and loads the CSS and JavaScript.
- `styles.css` controls colours, layout, table appearance, inputs, and buttons.
- `app.js` contains the routine data, day rendering, weight storage, and rest timers.
- `manifest.webmanifest` describes the app name, display mode, colours, and icon.
- `icon.svg` provides the app icon.
- `service-worker.js` caches app files for offline use.
- `Workout routine.html` is the original routine reference. It is not the active application source.

## How the App Works

### Day data

The `routines` object in `app.js` contains every workout day and exercise.

An exercise uses this basic structure:

```javascript
{
    id: "incline-press",
    name: "Incline Dumbbell Press",
    muscles: "Upper chest, front delts, triceps",
    reps: "3 x 8-12",
    rest: "2 min",
    seconds: 120
}
```

- `id` creates a unique JavaScript/storage identifier.
- `name` is shown as the exercise name.
- `muscles` explains what the exercise trains.
- `reps` uses the `sets x reps` format.
- `rest` is displayed initially.
- `seconds` controls the rest timer countdown.

### Day rendering

`renderWorkout(dayId)`:

1. Finds the selected routine in `routines`.
2. Adds the workout title and summary.
3. Creates one table row for every exercise.
4. Loads that day's saved weights.
5. Attaches rest timer click behaviour.

The day buttons call `renderWorkout(dayId)` when selected.

### Weight storage

Weights are saved using browser `localStorage`.

Each day uses a separate storage key:

- `monday-workout-weights`
- `tuesday-workout-weights`
- `thursday-workout-weights`
- `friday-workout-weights`

When the Save Weights button is pressed:

1. JavaScript reads every weight input.
2. It creates an object containing the exercise IDs and values.
3. `JSON.stringify()` converts the object into text.
4. `localStorage.setItem()` saves the text in the browser.

When a day is opened, `JSON.parse()` converts the stored text back into an object and restores the values.

### Rest timers

The rest button contains `data-seconds`, such as:

```html
<button type="button" class="rest-button" data-seconds="60">
    60 sec
</button>
```

JavaScript reads this value and starts a countdown using `setInterval()`.

- `clearInterval()` stops an existing timer.
- `Math.floor()` calculates minutes.
- `% 60` calculates remaining seconds.
- `textContent` updates the button label.
- `Ready` is shown when the countdown reaches zero.

## Running the App

### During development

Use VS Code Live Server:

1. Open `index.html`.
2. Right-click inside the editor.
3. Choose **Open with Live Server**.
4. Open the Live Server address in a browser, normally `http://127.0.0.1:5500`.

Do not open `index.html` through `file:///`. Service worker features do not operate reliably from a direct file address.

## PWA Progress

The app currently includes PWA metadata:

- Browser theme colour.
- Android web-app meta tag.
- Apple web-app meta tags.
- Manifest link.
- App icon link.
- Standalone display mode.
- Service worker registration.
- Offline file cache.

The service worker caches:

- `index.html`
- `styles.css`
- `app.js`
- `manifest.webmanifest`
- `icon.svg`

### Verifying PWA files

In Brave or Chrome:

1. Open the app through Live Server.
2. Press `Ctrl+Shift+I`.
3. Open **Application**.
4. Expand **Service Workers**.
5. Confirm `service-worker.js` is activated.
6. Expand the small arrow beside **Cache Storage**.
7. Confirm `gym-app-v1` contains the app files.
8. Open **Manifest** and confirm the app name and icon appear.

## Adding an Exercise

1. Open `app.js`.
2. Find the selected day's `exercises` array.
3. Add a new object.
4. Give it a unique `id`.
5. Add `name`, `muscles`, `reps`, `rest`, and `seconds`.

Example:

```javascript
{
    id: "leg-extension",
    name: "Leg Extension",
    muscles: "Quads",
    reps: "3 x 10-15",
    rest: "60 sec",
    seconds: 60
}
```

The existing rendering and saving code creates the table row and weight input automatically.

## Future Features

- Custom workout creation and editing.
- Routine import from text, PDF, CSV, or image.
- OCR for handwritten or photographed routines.
- Music playlist upload and playback.
- Set completion checkboxes.
- Workout history and weight history.
- Kilogram/pound unit selection.
- Packaging as an APK with Capacitor.
- Public HTTPS hosting for PWA installation.

## APK or Native App Preparation

For a real APK, the next framework would be Capacitor.

It would require:

- Node.js.
- Android Studio.
- Android SDK components.
- Java/JDK support.
- USB debugging or an Android emulator.

The APK itself can be built without a fee for personal use. Google Play publishing would require its separate developer registration fee.

## Troubleshooting

### Cache Storage is empty

- Confirm the app is opened through HTTP, not `file:///`.
- Confirm `service-worker.js` is registered and activated.
- Unregister the old worker and reload once.
- Check every filename in `APP_FILES`; one missing file prevents `cache.addAll()` from completing.
- Uncheck **Update on reload** after testing.

### Weights disappear after switching days

- Press Save Weights before changing days.
- Check that the correct day storage key is being used.
- Do not clear browser site data unless you intentionally want to erase saved weights.

### The rest timer does not appear

- Confirm `app.js` loads without JavaScript syntax errors.
- Confirm the exercise has a numeric `seconds` value.
- Confirm the browser has loaded `app.js` after `index.html`.

### The icon is missing

- Confirm `icon.svg` exists beside `index.html`.
- Confirm the manifest `src` is `icon.svg`.
- Confirm `<link rel="icon" href="icon.svg" type="image/svg+xml">` exists in `index.html`.
