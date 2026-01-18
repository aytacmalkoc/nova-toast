# Nova Toast Documentation

**Nova Toast** is a modern, lightweight, and framework-agnostic notification library designed for high-performance web applications. It features fluid animations, built-in promise handling, dark mode support, and a stackable notification system.

---

## 🚀 Installation

To use Nova Toast, simply include the CSS and JavaScript files in your project. It is written in Vanilla JS and has no external dependencies.

```html
<link rel="stylesheet" href="nova-toast.css">

<script src="nova-toast.js"></script>
```

## ⚙️ Global Configuration

You can customize the default behavior of all toasts by modifying the nova.settings object.

| Property           | Type     | Default        | Description                                             |
|--------------------|----------|----------------|---------------------------------------------------------|
| position           | string   | `bottom-right` | The default screen placement.                           |
| duration           | number   | `4000`         | How long the toast stays visible (ms).                  |
| maxStack           | number   | `3`            | Maximum number of toasts visible at once.               |
| showIcon           | boolean  | `true`         | Toggle the visibility of the type icon.                 |
| showProgressBar    | boolean  | `true`         | Toggle the animated progress bar.                       |
| animation          | string   | `bounce`       | Entry animation type (`bounce`, `tada`, `elastic`, `flip`). |
| theme              | string   | `light`        | Visual theme (`light` or `dark`).                       |
| pauseOnHover       | boolean  | `true`         | Pauses the timer when the mouse is over the toast.      |

## 🛠 Basic Usage

1. Simple Notifications

Use quick methods for standard notification types.

```js
nova.success("Profile updated successfully!");
nova.error("Could not save the changes.");
nova.info("A new version is available.");
```

2. Advanced Notifications

Use the `show` method to override global settings for a specific toast.

```js
nova.show("Custom Notification", {
    type: 'warning',       // success, error, info, warning
    pos: 'top-center',     // Overrides global position
    theme: 'dark',         // Overrides global theme
    duration: 5000,        // Custom display time
    animation: 'tada'      // Custom entry animation
});
```

## 🔄 Asynchronous Operations (Promises)

The nova.promise() method is designed to handle async workflows (like Fetch or Axios). It displays a loading state and automatically updates to success or error once the promise resolves.

```js
const myApiRequest = fetch('https://api.example.com/data');

nova.promise(myApiRequest, {
    loading: 'Uploading files...',
    success: (data) => `Upload complete: ${data.fileName}`,
    error: (err) => `Upload failed: ${err.message}`,
    theme: 'dark'
});
```

## 🖱 Interactive Actions

You can add buttons to your toasts to allow users to interact with the notification.

```js
nova.show("Message deleted.", {
    type: 'info',
    action: {
        text: 'Undo',
        callback: () => {
            console.log("Deletion reverted.");
        }
    }
});
```

## 📍 Layout & Placement

Nova supports 6 different screen positions:

- Top: `top-left`, `top-center`, `top-right`
- Bottom: `bottom-left`, `bottom-center`, `bottom-right`

Note: Toasts automatically stack downwards for top positions and upwards for bottom positions to ensure a clean visual flow.

## 🎨 Animations

Nova comes with a set of "Animate.css" inspired entrance effects:

- `bounce`: Energetic scaling entrance.
- `tada`: A playful "wobble" effect for success messages.
- `elastic`: A smooth, bouncy slide-in.
- `flip`: A 3D rotation entrance.

## 🌗 Dark Mode Support

Nova includes a native dark theme. You can enable it globally:

```js
nova.settings.theme = 'dark';
```

Or for a specific notification:

```js
nova.error("System error occurred", { theme: 'dark' });
```

## LICENSE

MIT License

Copyright (c) Aytac Malkoc

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.