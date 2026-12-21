let editIndex = null;

let OriginalAddress;
let OriginalCity;
let OriginalState;

window.addEventListener("DOMContentLoaded", async () => {
  let addbtn = document.getElementById("addaddress");
  let popup = document.getElementById("ADDRESSPOPUP");
  let CancelPopup = document.getElementById("Cancel");
  let Cancelbtn = document.getElementById("Cancelbtn");
  let Submitbtn = document.getElementById("Submitbtn");
  let ADDRESS = document.getElementById("ADDRESS");
  let CITY = document.getElementById("CITY");
  let STATE = document.getElementById("STATE");

  async function getdatabyID() {
    try {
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
    } catch (error) {
      console.log("Failed to fetch Patient", error.message);
    }
  }
  await getdatabyID();

  async function getAddressByID() {
    try {
      let URLSearchPatientid = new URLSearchParams(window.location.search);
      let patientid = URLSearchPatientid.get("id");

      let response = await fetch(
        `http://localhost:5000/PATIENT/${patientid}/ADDRESS`,
        {
          method: "GET",
        },
      );

      let addressData = await response.json();

      let datalist = document.getElementById("datalist");

      datalist.innerHTML = "";

      if (addressData.data.length === 0) {
        datalist.innerHTML = `
      <tr>
      <td colspan="4">No addresses saved for this patient</td>
      </tr>
    `;
        return;
      }
      addressData.data.forEach((item) => {
        let row = document.createElement("tr");

        row.innerHTML = `
        <td>${item.Address}</td>
        <td>${item.City}</td>
        <td>${item.State}</td>
      <td>
        <button class="btn-solid theme-primary DATABTN Edit" > Edit </button> 
        <button class="btn-solid theme-danger DATABTN Delete" > Delete </button> 
      </td>
      `;

        async function getAddressByAddressID(AddressID) {
          try {
            let response = await fetch(
              `http://localhost:5000/ADDRESS/${AddressID}`,
              {
                method: "GET",
              },
            );

            let addressData = await response.json();

            if (response.ok) {
              ADDRESS.value = addressData.Address;
              CITY.value = addressData.City;
              STATE.value = addressData.State;

              OriginalAddress = addressData.Address;
              OriginalCity = addressData.City;
              OriginalState = addressData.State;

              popup.style.display = "block";
            } else {
              console.log(addressData.message);
            }
          } catch (error) {
            console.log("Failed to fetch address", error.message);
          }
        }

        row.querySelector(".Edit").addEventListener("click", async () => {
          editIndex = item.AddressID;
          await getAddressByAddressID(item.AddressID);
        });

        row.querySelector(".Delete").addEventListener("click", async () => {
          try {
            let response = await fetch(
              `http://localhost:5000/DeleteAddress/${item.AddressID}`,
              {
                method: "DELETE",
              },
            );
            let result = await response.json();
            console.log(result);

            if (response.ok) {
              showToast("address deleted successfully!");
              await getAddressByID();
            }
          } catch (error) {
            console.log("failed to delete Address", error.message);
          }
        });

        datalist.appendChild(row);
      });
    } catch (error) {
      console.log("Failed to fetch Addresses", error.message);
    }
  }
  await getAddressByID();

  addbtn.addEventListener("click", () => {
    editIndex = null;

    ADDRESS.value = "";
    CITY.value = "";
    STATE.value = "";

    popup.style.display = "block";
  });

  CancelPopup.addEventListener("click", () => {
    popup.style.display = "none";
  });

  Cancelbtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  async function showToast(message) {
    let toastelement = document.getElementById("TOAST");

    document.getElementById("TOASTMESSAGE").innerText = message;

    let toast = bootstrap.Toast.getOrCreateInstance(toastelement, {
      delay: 2000,
    });
    toast.show();
  }

  Submitbtn.addEventListener("click", async (event) => {
    event.preventDefault();

    let AddressValid = validateAddress();
    let CityValid = validateCity();
    let StateValid = validateState();

    let response;

    if (!AddressValid || !CityValid || !StateValid) {
      return;
    }

    if (
      ADDRESS.value === OriginalAddress &&
      CITY.value === OriginalCity &&
      STATE.value === OriginalState
    ) {
      showToast("No changes were made!");
      return;
    }

    if (editIndex !== null) {
      try {
        response = await fetch(
          `http://localhost:5000/UpdateAddress/${editIndex}`,
          {
            method: "PUT",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              address: ADDRESS.value,
              city: CITY.value,
              state: STATE.value,
            }),
          },
        );
      } catch (error) {
        console.log("Failed to Put the address", error.message);
        return;
      }
    } else {
      try {
        let URLSearchPatientid = new URLSearchParams(window.location.search);
        let patientid = URLSearchPatientid.get("id");

        response = await fetch("http://localhost:5000/insertAddress", {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            address: ADDRESS.value,
            city: CITY.value,
            state: STATE.value,
            patientid: patientid,
          }),
        });
      } catch (error) {
        console.log("Failed to Post the address", error.message);
        return;
      }
    }

    if (response.ok) {
      if (editIndex === null) {
        showToast("New address added successfully!");
      } else {
        showToast("address updated successfully!");
      }
      editIndex = null;

      ADDRESS.value = "";
      CITY.value = "";
      STATE.value = "";

      await getAddressByID();

      popup.style.display = "none";

      console.log("Address saved successfully");
    } else {
      let errorData = await response.json();
      console.log(errorData.message);
    }
  });
});
