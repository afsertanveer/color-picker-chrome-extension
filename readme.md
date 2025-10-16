# Color Picker Project

A modern and simple web application that lets you **pick colors from your screen** using the **EyeDropper API**. This project is built with HTML, CSS, and JavaScript and is perfect for designers, developers, or anyone who wants to quickly get a color code from any part of their screen.

---

## Features

* **Pick Colors Anywhere:** Select a color directly from your screen using the EyeDropper tool.
* **Display Color Code:** Shows the picked color as a hexadecimal value.
* **Visual Preview:** A dedicated div updates its background to the picked color.
* **Copy to Clipboard:** The color code is automatically copied for easy use.
* **Simple UI:** Clean and responsive interface that works on modern browsers.

---

## How It Works

1. Open the project in a modern Chromium-based browser (Chrome, Edge, Opera).
2. Click the **Pick Color** button.
3. Move your cursor and select a color from anywhere on your screen.
4. The color hex code appears in a paragraph.
5. A div updates its background to the picked color, showing a live preview.
6. The color code is automatically copied to your clipboard for immediate use.

---

## Getting Started

### 1. Clone or Download the Project

```bash
git clone https://github.com/yourusername/color-picker.git
```

Or simply download the ZIP file and extract it.

### 2. Open in Browser

Open `index.html` in a supported browser:

* Chrome 95+ ✅
* Edge 95+ ✅
* Opera 81+ ✅
* Firefox ❌
* Safari ❌

> Note: EyeDropper API is not supported in Firefox and Safari.

---

## File Structure

```
color-picker/
│
├── index.html       # Main HTML file
├── index.css        # Stylesheet for layout and design
├── popup.js         # JavaScript logic for EyeDropper and color display
└── README.md        # Project documentation
```

---

## Example Code

```javascript
document.getElementById("pick-color").addEventListener("click", async () => {
  try {
    const eyeDropper = new EyeDropper();
    const result = await eyeDropper.open();
    const color = result.sRGBHex;

    // Display the hex code
    const colorCode = document.getElementById("color-code");
    colorCode.textContent = color;

    // Update the color preview div
    const colorDisplay = document.getElementById("color-display");
    colorDisplay.style.backgroundColor = color;
    colorDisplay.textContent = color;
    colorDisplay.style.color = "#fff";

    // Copy to clipboard
    await navigator.clipboard.writeText(color);
    console.log("Color copied:", color);
  } catch (err) {
    console.error("User cancelled or error:", err);
  }
});
```

---

## Styling

```css
body {
    font-family: Arial, sans-serif;
    padding: 20px;
}

button {
    padding: 10px 20px;
    cursor: pointer;
}

#color-code {
    margin-top: 10px;
    font-weight: bold;
}

#color-display {
    margin-top: 10px;
    padding: 20px;
    border: 1px solid #ccc;
    width: 150px;
    text-align: center;
    font-weight: bold;
    border-radius: 5px;
}
```

---

## License

This project is licensed under the MIT License. Feel free to use, modify, and distribute it freely.

---

## Author

Created by **[MD. AFSER]** – a simple, useful tool for designers and developers alike.

---

## Optional Enhancements

* Automatically switch div text color to black or white depending on background for readability.
* Save recently picked colors in a palette.
* Add a copy button instead of automatic clipboard copy.
