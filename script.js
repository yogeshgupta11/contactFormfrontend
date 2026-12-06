let editIndex = null;

window.addEventListener("DOMContentLoaded", async () => {
  let popup = document.getElementById("popup");
  let addbtn = document.getElementById("ADDBTN");
  let submit = document.getElementById("SUBMITBTN");
  let cancle = document.getElementById("CANCLEBTN");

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
      <button class =" btn-solid theme-primary DATABTN" >Edit</button>
      <button class =" btn-solid theme-danger DATABTN">Delete</button>
   </td>
    `;
    datalist.appendChild(row);
    let editbtn = row.querySelector(".DATABTN");
    let deletebtn = row.querySelector(".DATABTN");

    editbtn.addEventListener("click", () => {
      editIndex = index;
      popup.style.display = "block";

      USERNAME.value = item.Name;
      PHONENUMBER.value = item.phoneNumber;
      EMAIL.value = item.email;
      AGE.value = item.age;
      GENDER.value = item.gender;
    });

    deletebtn.addEventListener("click", () => {});
  });

  submit.addEventListener("click", () => {
    validateusername();
    validatephonenumber();
    validateEmail();
    validateAge();
    validateGender();
    console.log("submited");
  });

  addbtn.addEventListener("click", () => {
    popup.style.display = "block";
  });
  cancle.addEventListener("click", () => {
    popup.style.display = "none";
  });
});
