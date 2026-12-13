window.addEventListener("DOMContentLoaded", async () => {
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
});
