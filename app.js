let count = 0;

// Select the value and all buttons
const value = document.querySelector("#value");
const btns = document.querySelectorAll(".btn");

btns.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    // Determine which button was clicked using the 'styles' variable
    const styles = e.currentTarget.classList;

    // Logic Gate: Adjust the count based on the class
    if (styles.contains("decrease")) {
      if (count >  0){
        count--;
      } else {
        // Optional: Alert the user or just keep it at 0
        console.log("Limit reached: Counter cannot be negative.");
      }
    } else if (styles.contains("increase")) {
      count++;
    } else {
      count = 0; // The Reset button
    }

    // --- State-Based UI Updates ---
    
    // Change color based on positive/negative
    if (count > 0) {
      value.style.color = "green";
    } else if (count < 0) {
      value.style.color = "red";
    } else {
      value.style.color = "#222";
    }

    // Update the actual text on the screen
    value.textContent = count;
  });
});