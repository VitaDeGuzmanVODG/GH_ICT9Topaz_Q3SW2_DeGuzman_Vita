// Function to check laptop based on budget
function checkBudget() {
    // Get input value
    let budget = Number(document.getElementById('budget').value);
    
    // Conditions using operators
    let result = "";
    
    if (budget >= 500000) {
        result = "You can buy a HIGH-END gaming laptop";
    }
    else if (budget >= 30000) {
        result = "You can buy a MID-RANGE laptop";
    }
    else if (budget >= 15000) {
        result = "You can buy a BASIC laptop";
    }
    else {
        result = "Budget is too low.";
    }

    // Display result
    document.getElementById('output').innerHTML = result; 
}