let editIndex = null;

let selectPatientid = null;

let OriginalName;
let OriginalPhone;
let OriginalEmail;
let OriginalAge;
let OriginalGender;

window.addEventListener("DOMContentLoaded", async () => {
  let popup = document.getElementById("popup");
  let addbtn = document.getElementById("ADDBTN");
  let submit = document.getElementById("SUBMITBTN");
  let cancle = document.getElementById("CANCLEBTN");
  let canclepop = document.getElementById("Cancel");
  let searchPatient = document.getElementById("SEARCHINPUT");
  let deletePopup = document.getElementById("exampleDialog");
  let deleterecord = document.getElementById("delete");
  let closeDeletePopup = document.getElementById("close");
  let closePopup = document.getElementById("closePopup");
  // searchfetch api

  async function SearchInput() {
    let search = searchPatient.value;

    if (search.trim() === "") {
      FetchAlldata();
      return;
    }

    let response = await fetch(
      `http://localhost:5000/search?search=${encodeURIComponent(search)}`,
    );
    let searchedPatients = await response.json();
    Renderalldata(searchedPatients);
  }
  searchPatient.addEventListener("input", () => {
    SearchInput();
  });
  //  fetch all records

  async function FetchAlldata() {
    let response = await fetch("http://localhost:5000/RENDER");
    let AllPatients = await response.json();

    Renderalldata(AllPatients);
  }

  function Renderalldata(patientdata) {
    DisplayData(patientdata);
  }

  function DisplayData(dataObject) {
    let datalist = document.getElementById("datlist");

    datalist.innerHTML = "";

    dataObject.forEach((item) => {
      let row = document.createElement("tr");

      row.innerHTML = `
      <td>${item.patientid}</td>
      <td>${item.Name}</td>
      <td>${item.phoneNumber}</td>
      <td>${item.email}</td>
      <td>${item.age}</td>
      <td>${item.gender}</td>
      <td>
        <button class="btn-solid theme-primary DATABTN Edit">Edit</button>
        <button class="btn-solid theme-danger DATABTN Delete">Delete</button>
        <button class="btn-solid theme-success DATABTN View">View</button>
      </td>
    `;

      datalist.appendChild(row);

      let editbtn = row.querySelector(".Edit");
      let deletebtn = row.querySelector(".Delete");
      let viewbtn = row.querySelector(".View");

      editbtn.addEventListener("click", async () => {
        await getpatientbyid();
      });

      async function getpatientbyid() {
        editIndex = item.patientid;

        let response = await fetch(
          `http://localhost:5000/PATIENT/${item.patientid}`,
          {
            method: "GET",
          },
        );

        let patientdata = await response.json();
        let selectPatient = patientdata[0];

        popup.style.display = "block";

        USERNAME.value = selectPatient.Name;
        PHONENUMBER.value = selectPatient.phoneNumber;
        EMAIL.value = selectPatient.email;
        AGE.value = selectPatient.age;
        GENDER.value = selectPatient.gender;

        OriginalName = selectPatient.Name;
        OriginalPhone = selectPatient.phoneNumber;
        OriginalEmail = selectPatient.email;
        OriginalAge = selectPatient.age;
        OriginalGender = selectPatient.gender;
      }

      deletebtn.addEventListener("click", () => {
        selectPatientid = item.patientid;
        deletePopup.showModal();
      });

      viewbtn.addEventListener("click", () => {
        window.location.href = `view_index.html?id=${item.patientid}`;
      });
    });
  }
  await FetchAlldata();

  deleterecord.addEventListener("click", async () => {
    let response = await fetch(
      `http://localhost:5000/Delete/${selectPatientid}`,
      {
        method: "DELETE",
      },
    );

    let result = await response.json();

    console.log(result);

    if (response.ok) {
      deletePopup.close();
      selectPatientid = null;
      showToast("Contact deleted successfully!");
      await FetchAlldata();
    }
  });

  closeDeletePopup.addEventListener("click", () => {
    deletePopup.close();
    selectPatientid = null;
  });

  closePopup.addEventListener("click", () => {
    deletePopup.close();
  });

  // Toast

  async function showToast(message) {
    let toastelement = document.getElementById("TOAST");

    document.getElementById("TOASTMESSAGE").innerText = message;
    let toast = bootstrap.Toast.getOrCreateInstance(toastelement, {
      delay: 2000,
    });
    toast.show();
  }

  submit.addEventListener("click", async (event) => {
    event.preventDefault();

    let nameValid = validateusername();
    let numberValid = validatephonenumber();
    let emailValid = validateEmail();
    let ageValid = validateAge();
    let genderValid = validateGender();

    if (
      // true means its valid,
      // false means its not valid,
      // and if something is notvalid so the if condtion become truee
      !nameValid ||
      !numberValid ||
      !emailValid ||
      !ageValid ||
      !genderValid
    ) {
      return;
    }

    if (
      USERNAME.value === OriginalName &&
      EMAIL.value === OriginalEmail &&
      PHONENUMBER.value === OriginalPhone &&
      AGE.value == OriginalAge &&
      GENDER.value === OriginalGender
    ) {
      showToast("No changes were made!");
      return;
    }

    let response;
    if (editIndex !== null) {
      response = await fetch(`http://localhost:5000/Update/${editIndex}`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          Name: USERNAME.value,
          phoneNumber: PHONENUMBER.value,
          email: EMAIL.value,
          age: AGE.value,
          gender: GENDER.value,
        }),
      });
    } else {
      response = await fetch("http://localhost:5000/insert", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          Name: USERNAME.value,
          phoneNumber: PHONENUMBER.value,
          email: EMAIL.value,
          age: AGE.value,
          gender: GENDER.value,
        }),
      });
    }

    let result = await response.json();
    console.log(result);

    if (response.ok) {
      if (editIndex === null) {
        showToast("New contact added successfully!");
      } else {
        showToast("Contact updated successfully!");
      }

      editIndex = null;

      USERNAME.value = "";
      PHONENUMBER.value = "";
      EMAIL.value = "";
      AGE.value = "";
      GENDER.value = "";

      popup.style.display = "none";

      await FetchAlldata();
    }
  });

  addbtn.addEventListener("click", () => {
    editIndex = null;
    popup.style.display = "block";
  });
  cancle.addEventListener("click", () => {
    popup.style.display = "none";
  });
  canclepop.addEventListener("click", () => {
    popup.style.display = "none";
  });
});
