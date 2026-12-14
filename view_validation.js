let Address = document.getElementById("ADDRESS");
let City = document.getElementById("CITY");
let State = document.getElementById("STATE");

function validateAddress() {
  if (Address.value === "") {
    document.getElementById("ADDRESSERROR").innerText = "";
    return false;
  } else if (/^[a-zA-Z0-9\s.,'#-]{5,100}$/.test(Address.value)) {
    document.getElementById("ADDRESSERROR").innerText = "";
    return true;
  } else {
    document.getElementById("ADDRESSERROR").innerText = "Enter a valid address";
    return false;
  }
}

Address.addEventListener("input", () => {
  validateAddress();
});

function validateCity() {
  if (City.value === "") {
    document.getElementById("CITYERROR").innerText = "";
    return false;
  } else if (/^[a-zA-Z]+(?:[\s-'\.][a-zA-Z]+)*$/.test(City.value)) {
    document.getElementById("CITYERROR").innerText = "";
    return true;
  } else {
    document.getElementById("CITYERROR").innerText = "Enter valid City";
    return false;
  }
}

City.addEventListener("input", () => {
  validateCity();
});

function validateState() {
  if (State.value === "") {
    document.getElementById("STATEERROR").innerText = "";
    return false;
  } else if (/^[a-zA-Z]+(?:[\s-'\.][a-zA-Z]+)*$/.test(State.value)) {
    document.getElementById("STATEERROR").innerText = "";
    return true;
  } else {
    document.getElementById("STATEERROR").innerText = "Enter valid City";
    return false;
  }
}

State.addEventListener("input", () => {
  validateState();
});
