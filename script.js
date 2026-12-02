let popup = document.getElementById("popup");
let addbtn = document.getElementById("ADDBTN");
let submit = document.getElementById("SUBMITBTN");
let cancle = document.getElementById("CANCLEBTN");

submit.addEventListener("click", () => {
  validateusername();
  validatephonenumber();
  validateEmail();
  validateAge();
  validateGender();
  console.log("submited")
});

addbtn.addEventListener("click", () => {
  popup.style.display = "block";
});
cancle.addEventListener("click", () => {
  popup.style.display = "none";
});

