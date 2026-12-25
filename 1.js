
const marksForm = document.getElementById("marksForm");

marksForm.addEventListener("submit", (event)=> {

    event.preventDefault();

    // Get marks from the input fields
    const mark1 = Number(document.getElementById("subject1").value);
    const mark2 = Number(document.getElementById("subject2").value);
    const mark3 = Number(document.getElementById("subject3").value);
    const mark4 = Number(document.getElementById("subject4").value);
    const mark5 = Number(document.getElementById("subject5").value);

    // Store marks in an array
    const marks = [mark1, mark2, mark3, mark4, mark5];

    // Validate marks
    for (let mark of marks) {
        if (mark < 0 || mark > 100) {
            alert("Each mark must be between 0 and 100.");
            return;
        }
    }

    // Calculate total marks
    const total = mark1 + mark2 + mark3 + mark4 + mark5;

    // Calculate average marks
    const average = total / 5;

    // Determine grade
    let grade;

    if (average >= 90) {
        grade = "A";
    } 
    else if (average >= 80) {
        grade = "B";
    } 
    else if (average >= 70) {
        grade = "C";
    } 
    else if (average >= 60) {
        grade = "D";
    } 
    else {
        grade = "F";
    }

    // Display results
    document.getElementById("total").textContent = total;
    document.getElementById("average").textContent = average.toFixed(2);
    document.getElementById("grade").textContent = grade;

});
