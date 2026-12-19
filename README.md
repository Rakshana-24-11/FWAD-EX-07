# EX-07: Canvas Drawing App

## AIM
Build a browser drawing tool using HTML5 Canvas and JavaScript.

## DESIGN STEPS
Step 1:
Create an HTML5 web page with a Canvas element for drawing the shapes.

Step 2:
Set the width and height of the Canvas and define its drawing area.

Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

Step 4:
Use different colors and drawing methods to create the shapes.

Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.


## IMPLEMENTATION
* **index.html:** Toolbar controls and canvas workspace credited to **Rakshana Priya P A (BE CSE)**.
* **style.css:** Clean blue-and-slate responsive interface.
* **script.js:** Mouse drawing handlers, live shape previews, clear button, and PNG download.

## PROGRAM
```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SketchPad Studio - Rakshana Priya P A</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app-container">
        <!-- Header -->
        <header class="app-header">
            <h1>SketchPad HTML5 Canvas Studio</h1>
            <span class="student-tag">Rakshana Priya P A | BE CSE</span>
        </header>

        <!-- Drawing Toolbar -->
        <div class="toolbar">
            <div class="tool-group">
                <button class="tool-btn active" data-tool="brush">Brush</button>
                <button class="tool-btn" data-tool="line">Line</button>
                <button class="tool-btn" data-tool="rectangle">Rectangle</button>
                <button class="tool-btn" data-tool="circle">Circle</button>
                <button class="tool-btn" data-tool="eraser">Eraser</button>
            </div>

            <div class="tool-group">
                <label for="colorPicker">Color:</label>
                <input type="color" id="colorPicker" value="#2563eb">

                <label for="brushSize">Size:</label>
                <input type="range" id="brushSize" min="1" max="30" value="4">
                <span id="sizeDisplay">4px</span>
            </div>

            <div class="tool-group">
                <button id="clearBtn" class="action-btn danger">Clear</button>
                <button id="saveBtn" class="action-btn success">Download PNG</button>
            </div>
        </div>

        <!-- Drawing Canvas Area -->
        <div class="canvas-wrapper">
            <canvas id="drawingCanvas" width="900" height="480"></canvas>
        </div>

        <!-- Footer -->
        <footer>
            <p>Designed & Developed by <strong>Rakshana Priya P A</strong> | BE CSE</p>
        </footer>
    </div>

    <script src="script.js"></script>
</body>
</html>
```
## OUTPUT
<img width="1344" height="756" alt="image_a2bee5cf" src="https://github.com/user-attachments/assets/b40daa97-4310-4e70-90c3-854fc56a2128" />


## RESULT
The HTML5 Canvas drawing application was created and run successfully.
