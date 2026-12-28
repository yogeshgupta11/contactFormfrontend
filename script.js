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

  let sortColumn = "patientid";
  let sortOrder = "ASC";

  let currentpage = 1;
  let pageSize = 10;
  let totalRecords = 0;

  //shorting api

  function Shortdata() {
    let sortButtons = document.querySelectorAll(".Shorting");

    sortButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (sortColumn === button.id) {
          sortOrder = sortOrder === "ASC" ? "DESC" : "ASC"; // This is called ternary operator,its structure is, condition ? value_if_true : value_if_false;
        } else {
          sortColumn = button.id;
          sortOrder = "ASC";
        }
        currentpage = 1;

        FetchAlldata();
      });
    });
  }

  Shortdata();

  // searchfetch api

  async function SearchInput() {
    let search = searchPatient.value;

    if (search.trim() === "") {
      FetchAlldata();
      return;
    }

    let response = await fetch(
      `http://localhost:5000/search?search=${encodeURIComponent(search)}`, //    encodeURIComponent  dont break the url structure, like red shoes, space  can break the url so encodeURIComponent make that red%20shoes and that work correct.
    );
    let searchedPatients = await response.json();
    Renderalldata(searchedPatients);
  }
  searchPatient.addEventListener("input", () => {
    SearchInput();
  });

  //  fetch all records

  async function FetchAlldata() {
    let response = await fetch(
      `http://localhost:5000/RENDER?sortColumn=${sortColumn}&sortOrder=${sortOrder}&pageNumber=${currentpage}&pageSize=${pageSize}`,
    );

    let result = await response.json();

    if (!response.ok) {
      console.log(result.message);
      return;
    }

    totalRecords = result.totalRecords;

    Renderalldata(result.data);

    CreatePagination();
  }

  // create pagination

  function CreatePagination() {
    let pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    let totalPages = Math.ceil(totalRecords / pageSize); // its like  Math.ceil(25/ 10); so now there will be 3 pages with 10 records on each page.

    if (totalPages === 0) return;

    // += adds new HTML without removing the existing HTML.

    pagination.innerHTML += `
        <li class="page-item ${currentpage === 1 ? "disabled" : ""}"> 
            <a class="page-link" href="#" id="Previous">Previous</a>
        </li>
    `;

    for (let i = 1; i <= totalPages; i++) {
      pagination.innerHTML += `
            <li class="page-item ${currentpage === i ? "active" : ""}">
                <a class="page-link" href="#" id="${i}">${i}</a>
            </li> 
        `;
    }

    pagination.innerHTML += `
        <li class="page-item ${currentpage === totalPages ? "disabled" : ""}">
            <a class="page-link" href="#" id="Next">Next</a>
        </li>
    `;

    pagination.querySelectorAll(".page-link").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();

        if (button.id === "Previous" && currentpage > 1) {
          currentpage--;
        } else if (button.id === "Next" && currentpage < totalPages) {
          currentpage++;
        } else if (/^\d+$/.test(button.id)) {
          currentpage = Number(button.id);
        } else {
          return;
        }

        FetchAlldata();
      });
    });
  }

  function Renderalldata(patientdata) {
    DisplayData(patientdata);
  }

  // render records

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
