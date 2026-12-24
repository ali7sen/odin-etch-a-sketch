# odin-etch-a-sketch

[Try the live demo](https://ali7sen.github.io/odin-etch-a-sketch/)

I built this drawing app with HTML, CSS and JavaScript as part of [The Odin Project’s Foundations course](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). I chose click-and-drag controls so you can move across the grid without leaving a trail between strokes.

## How to draw

1. Open the live demo or download the project and open `index.html` in your browser.
2. Enter a whole number from **1 to 100** and click **Create Grid** or press **Enter**. For example, `16` creates a 16 × 16 grid.
3. Choose a drawing mode. **Black** is selected by default.
4. Click a square to fill it, or hold down the left mouse button and drag to draw.

Use **Clear Drawing** to start over on the same grid. Creating a new grid also clears your drawing.

## Drawing modes

- **Black** fills each square with solid black.
- **Rainbow** picks a new random RGB color each time you draw on a square.
- **Shading Black** darkens a square with each pass. It starts at 10% opacity and turns fully black on the tenth pass.

## What I learned

I used JavaScript to create the squares and CSS Flexbox to arrange them into rows. The drawing area stays the same size, so increasing the number of squares lets you draw finer details.

I also learned how to share one event handler across all the squares while keeping track of each square’s shading separately. The handler uses `event.currentTarget` to identify the square and `dataset.visits` to count how many times it has been shaded.