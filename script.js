// 1. Grab all elements with the class name 'box'
const boxes = document.querySelectorAll('.box');

// 2. Loop through each box and add a click event listener
boxes.forEach((box) => {
    box.addEventListener('click', () => {
        // Get the index number of the clicked box
        const index = box.getAttribute('data-index');
        
        console.log(`Box ${index} was clicked!`);
        
        // Example action: Change the text inside the clicked box to 'X'
        if (box.innerText === "") {
            box.innerText = "X";
            box.style.color = "black";
            box.style.fontSize = "40px";
            box.style.display = "flex";
            box.style.justifyContent = "center";
            box.style.alignItems = "center";
        }
    });
});