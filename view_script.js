window.addEventListener("DOMContentLoaded", async () => {
  let addbtn = document.getElementById("addaddress");
  let popup = document.getElementById("ADDRESSPOPUP");
  let CancelPopup = document.getElementById("Cancel");
  let Cancelbtn = document.getElementById("Cancelbtn");
  let Submitbtn = document.getElementById("Submitbtn");
  async function getdatabyID() {
    let patientID = document.getElementById("patientid");
    let name = document.getElementById("Name");
    let phoneNumber = document.getElementById("PhoneNumber");
    let email = document.getElementById("Email");
    let age = document.getElementById("Age");
    let gender = document.getElementById("Gender");

    let URLSearchPatientid = new URLSearchParams(window.location.search);

    let patientid = URLSearchPatientid.get("id");
    console.log("Patient ID:", patientid);

    let response = await fetch(`http://localhost:5000/PATIENT/${patientid}`, {
      method: "GET",
    });
    let patientdata = await response.json();
    let selectPatient = patientdata[0];

    patientID.innerText = selectPatient.patientid;
    name.innerText = selectPatient.Name;
    phoneNumber.innerText = selectPatient.phoneNumber;
    email.innerText = selectPatient.email;
    age.innerText = selectPatient.age;
    gender.innerText = selectPatient.gender;
  }
  await getdatabyID();

  addbtn.addEventListener("click", () => {
    popup.style.display = "block";
  });

  CancelPopup.addEventListener("click", () => {
    popup.style.display = "none";
  });

  Cancelbtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  Submitbtn.addEventListener("click", (event) => {
    event.preventDefault();

    let AddressValid = validateAddress();
    let CityValid = validateCity();
    let StateValid = validateState();

    if (!AddressValid || !CityValid || !StateValid) {
      return;
    }
    console.log("the valid ifo submited ");
    popup.style.display = "none"; 
  });
});
