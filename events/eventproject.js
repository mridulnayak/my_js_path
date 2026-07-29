// 1. Selecting elements to manipulate
const currcolor = document.getElementById('status');
const changecolor = document.getElementById('color');
const move_change = document.getElementById('colorchanging')
// 2. Create an array (a list) of colors
const colors_ = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#1A535C', '#F7FFF7'];

// 3. Keep track of which color we are on
let currentIndex = 0;

// Add event listener to the button
changecolor.addEventListener('click', function() {
    // Get the next color from our list
    const nextColor = colors_[currentIndex];

    // Change the background color of the body
    document.body.style.backgroundColor = nextColor;

    // Update the text on the heading
    currcolor.innerText = "Current Color: " + nextColor;
    
    // Move to the next color for the next click
    currentIndex++;

    // If we reach the end of our list, go back to the start (0)
    if (currentIndex === colors_.length) {
        currentIndex = 0;
    }
});

//change color by movemtnb of mouse
document.addEventListener('mousemove',function(){
    const nextColor = colors_[currentIndex];
    document.body.style.backgroundColor= nextColor;
    currcolor.innerText = "Current Color: " + nextColor;
    currentIndex++;
    if (currentIndex === colors_.length) {
        currentIndex = 0;
    }
});
