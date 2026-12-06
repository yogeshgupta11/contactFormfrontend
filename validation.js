let username = document.getElementById("USERNAME");
let number = document.getElementById("PHONENUMBER");
let email = document.getElementById("EMAIL");
let age = document.getElementById("AGE");
let gender = document.getElementById("GENDER");

function validateusername() {
  if (/[^a-zA-Z ]/.test(username.value)) {
    document.getElementById("NAMEERROR").innerText = "Use Only Letters";
    return false;
  } else {
    document.getElementById("NAMEERROR").innerText = "";
    return true;
  }
}
username.addEventListener("input", () => {
  validateusername();
});

function validatephonenumber() {
  if (number.value === "") {
    document.getElementById("PHONENUMBERERROR").innerText = "";
    return false;
  } else if (!/^[0-9]+$/.test(number.value)) {
    document.getElementById("PHONENUMBERERROR").innerText = "Use Only Numbers";
    return false;
  } else if (!/^[0-9]{10,}$/.test(number.value)) {
    document.getElementById("PHONENUMBERERROR").innerText =
      " Use Atleast 10 Dighit";
    return false;
  } else {
    document.getElementById("PHONENUMBERERROR").innerText = "";
    return true;
  }
}
number.addEventListener("input", () => {
  validatephonenumber();
});

function validateEmail() {
  if (email.value === "") {
    document.getElementById("EMAILERROR").innerText = "";
    return false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    document.getElementById("EMAILERROR").innerText = "Enter valid Email";
    return false;
  } else {
    document.getElementById("EMAILERROR").innerText = "";
    return true;
  }
}
email.addEventListener("input", () => {
  validateEmail();
});

function validateAge() {
  if (age.value === "") {
    document.getElementById("AGEERROR").innerText = "";
    return false;
  } else if (age.value < 1) {
    document.getElementById("AGEERROR").innerText = "Enter Valid Age ";
    return false;
  } else {
    document.getElementById("AGEERROR").innerText = "";
    return true;
  }
}
age.addEventListener("input", () => {
  validateAge();
});

function validateGender() {
  if (gender.value === "") {
    document.getElementById("GENDERERROR").innerText = "";
    return false;
  } else if (/[^a-zA-Z ]/.test(gender.value)) {
    document.getElementById("GENDERERROR").innerText = "Use Only Letters";
    return false;
  } else {
    document.getElementById("GENDERERROR").innerText = "";
    return true;
  }
}
gender.addEventListener("input", () => {
  validateGender();
});
