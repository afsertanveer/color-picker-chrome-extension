document.getElementById("pick-color").addEventListener("click", async () => {
  try {
    const eyeDropper = new EyeDropper();
    const result = await eyeDropper.open();
    const color = result.sRGBHex;

    // Show hex code
    const colorCode = document.getElementById("color-code");
    colorCode.textContent = color;

    // Show color in a div
    const colorDisplay = document.getElementById("color-display");
    colorDisplay.style.backgroundColor = color;
    colorDisplay.textContent = color; // optional: show text inside div
    colorDisplay.style.color = "#fff"; // make text readable if dark

    // Copy to clipboard
    await navigator.clipboard.writeText(color);
    console.log("Color copied:", color);
  } catch (err) {
    console.error("User cancelled or error:", err);
  }
});
