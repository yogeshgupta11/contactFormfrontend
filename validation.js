let username = document.getElementById("USERNAME");
let number = document.getElementById("PHONENUMBER");
let email = document.getElementById("EMAIL");
let age = document.getElementById("AGE");
let gender = document.getElementById("GENDER");




function validateusername() {
  if (/[^a-zA-Z ]/.test(username.value)) {
    document.getElementById("NAMEERROR").innerText = "Use Only Letters";
  } else {
    document.getElementById("NAMEERROR").innerText = "";
  }
}
username.addEventListener("input", () => {
  validateusername();
});

function validatephonenumber() {
  if (number.value === "") {
    document.getElementById("PHONENUMBERERROR").innerText = "";
  } else if (!/^[0-9]+$/.test(number.value)) {
    document.getElementById("PHONENUMBERERROR").innerText = "Use Only Numbers";
  } else if (!/^[0-9]{10,}$/.test(number.value)) {
    document.getElementById("PHONENUMBERERROR").innerText =
      " Use Atleast 10 Dighit";
  } else {
    document.getElementById("PHONENUMBERERROR").innerText = "";
  }
}
number.addEventListener("input", () => {
  validatephonenumber();
});

function validateEmail() {
  if (email.value === "") {
    document.getElementById("EMAILERROR").innerText = "";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    document.getElementById("EMAILERROR").innerText = "Enter valid Email";
  } else {
    document.getElementById("EMAILERROR").innerText = "";
  }
}
email.addEventListener("input", () => {
  validateEmail();
});

function validateAge() {
  if (age.value === "") {
    document.getElementById("AGEERROR").innerText = "";
  } else if (age.value < 1) {
    document.getElementById("AGEERROR").innerText = "Enter Valid Age ";
  } else {
    document.getElementById("AGEERROR").innerText = "";
  }
}
age.addEventListener("input", () => {
  validateAge();
});

function validateGender() {
  if (gender.value === "") {
    document.getElementById("GENDERERROR").innerText = "";
  } else if (/[^a-zA-Z ]/.test(gender.value)) {
    document.getElementById("GENDERERROR").innerText = "Use Only Letters";
  } else {
    document.getElementById("GENDERERROR").innerText = "";
  }
}
gender.addEventListener("input", () => {
  validateGender();
});
