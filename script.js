let editIndex = null;

window.addEventListener("DOMContentLoaded", async () => {
  let popup = document.getElementById("popup");
  let addbtn = document.getElementById("ADDBTN");
  let submit = document.getElementById("SUBMITBTN");
  let cancle = document.getElementById("CANCLEBTN");
  let canclepop = document.getElementById("Cancel");

  let response = await fetch("http://localhost:5000/RENDER");
  let dataObject = await response.json();
  let datalist = document.getElementById("datlist");

  dataObject.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
   <td>${item.patientid}</td>
   <td>${item.Name}</td>
   <td>${item.phoneNumber}</td>
   <td>${item.email}</td>
   <td>${item.age}</td>
   <td>${item.gender}</td>
   <td>
      <button class =" btn-solid theme-primary DATABTN Edit" >Edit</button>
      <button class =" btn-solid theme-danger DATABTN  Delete">Delete</button>
      <button class =" btn-solid theme-success DATABTN  View">View</button>
   </td>
    `;
    datalist.appendChild(row);
    let editbtn = row.querySelector(".Edit");
    let deletebtn = row.querySelector(".Delete");
    let viewbtn = row.querySelector(".View");

    editbtn.addEventListener("click", async () => {
      editIndex = index;
      popup.style.display = "block";

      USERNAME.value = item.Name;
      PHONENUMBER.value = item.phoneNumber;
      EMAIL.value = item.email;
      AGE.value = item.age;
      GENDER.value = item.gender;
    });

    deletebtn.addEventListener("click", async () => {
      let response = await fetch(`http://localhost:5000/Delete/${index}`, {
        method: "DELETE",
      });

      let result = await response.json();

      console.log(result);

      if (response.ok) {
        window.location.reload();
      }
    });

    viewbtn.addEventListener("click", () => {
      window.location.href = "view_index.html";
    });
  });

  submit.addEventListener("click", async (event) => {
    event.preventDefault();

    let nameValid = validateusername();
    let numberValid = validatephonenumber();
    let emailValid = validateEmail();
    let ageValid = validateAge();
    let genderValid = validateGender();

    if (
      !nameValid ||
      !numberValid ||
      !emailValid ||
      !ageValid ||
      !genderValid
    ) {
      return;
    }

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
      editIndex = null;
      popup.style.display = "none";
      window.location.reload();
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
