function checkCGPA() {
  let input = document.getElementById('student-cgpa').value;
  let cgpa = Number(input);
  let displayArea = document.getElementById('display');

if (input === '') {
  displayArea.innerHTML = "PLEASE ENTER YOUR CGPA"
} else if (cgpa < 0 || cgpa > 4 || !Number.isFinite(cgpa)) {
  displayArea.innerHTML = "Invalid Score";
} else if (cgpa >= 3.5) {
  displayArea.innerHTML = "Distinction";
} else if (cgpa >= 3.0) {
  displayArea.innerHTML = "Upper Credit";
} else if (cgpa >= 2.5) {
  displayArea.innerHTML = "lower Credit";
} else {
  displayArea.innerHTML ="FAIL!!!";
}
if (!input.includes(".")) {
  displayArea.innerHTML = "Please Enter Your Cgpa in Decimal  Format"
}
document.getElementById('student-cgpa').value = '';
}