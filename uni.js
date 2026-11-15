function checkCGPA() {
  let input = document.getElementById('student-cgpa').value;
  let cgpa = Number(input);
  let displayArea = document.getElementById('display');


  if (input === '') {
  displayArea.innerHTML = "PLEASE ENTER YOUR CGPA"
} else if (cgpa < 0 || cgpa > 5 || !Number.isFinite(cgpa)) {
  displayArea.innerHTML = "Invalid Score";
} else if (cgpa >= 4.5) {
  displayArea.innerHTML = "First class";
} else if (cgpa >= 3.5) {
  displayArea.innerHTML = "Second Class Upper";
} else if (cgpa >= 2.4) {
  displayArea.innerHTML = "Second Class Lower";
} else if (cgpa >= 1.5) {
  displayArea.innerHTML = "Third Class"
} else if (cgpa >= 1.0) {
  displayArea.innerHTML = "Pass"
} else {
  displayArea.innerHTML ="FAIL!!!";
}

if (!input.includes(".")) {
  displayArea.innerHTML = "Please Enter Your Cgpa in Decimal  Format"
}
document.getElementById('student-cgpa').value = '';
}