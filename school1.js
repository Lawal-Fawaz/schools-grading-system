function checkGrade() {
  let scoreInput = document.getElementById('student-score').value;
  let score = Number(scoreInput)
    let displayArea = document.getElementById('display')




  if (scoreInput === "" || score < 0 || score > 100) {
  displayArea.textContent ="invalid";
  } else if (score >= 75) {
    displayArea.innerHTML ="A1";
  }else if (score >= 70) {
    displayArea.innerHTML = "B2";
  } else if (score >= 65) {
    displayArea.innerHTML = "B3";
  } else if (score >= 60) {
    displayArea.innerHTML = "C4";
  } else if (score >= 55) {
    displayArea.innerHTML = "C5";
  } else if (score >= 50) {
    displayArea.innerHTML = "C6";
  } else if (score >= 45) {
    displayArea.innerHTML = "D7";
  } else if (score >= 40) {
    displayArea.innerHTML = "E8";
  } else  {
    displayArea.innerHTML = "F9"
  }
  
  if (scoreInput === "") {
    displayArea.innerHTML = "PLEASE ENTER YOUR SCORE"
  } else if ( score < 0 || score > 100 || !Number.isInteger(score)) {
    displayArea.innerHTML = "Invalid Score"
  }

  document.getElementById("student-score").value = '';
  }