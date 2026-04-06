const form = document.getElementById("demoForm");

function showError(id, msg) {
  document.getElementById(id + "Error").textContent = msg;
}

function clearError(id) {
  document.getElementById(id + "Error").textContent = "";
}

document.getElementById("phoneNum").addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, "");
  clearError("phoneNum");
});

document.getElementById("emailId").addEventListener("input", function () {
  this.value = this.value.toLowerCase().replace(/\s/g, "");
  clearError("emailId");
});

["fullName", "phoneNum", "emailId", "demoMessage"].forEach(id => {
  document.getElementById(id).addEventListener("input", () => clearError(id));
});

document.getElementById("submitBtn").addEventListener("click", () => {
  let valid = true;

  const fullName = document.getElementById("fullName").value.trim();
  const phoneNum = document.getElementById("phoneNum").value.trim();
  const emailId = document.getElementById("emailId").value.trim();
  const demoMessage = document.getElementById("demoMessage").value.trim();
  const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/;

  if (!fullName) { showError("fullName", "Full Name is required"); valid = false; }
  if (!phoneNum) { showError("phoneNum", "Phone Number is required"); valid = false; }
  // else if (!/^\d{10}$/.test(phoneNum)) { showError("phoneNum", "Enter 10 digit mobile number"); valid = false; }
  if (!emailId) {
    showError("emailId", "Email is required"); valid = false;
  } else if (!emailValid.test(emailId)) { showError("emailId", "Enter valid Email"); valid = false; }
  if (!demoMessage) {
    showError("demoMessage", "Message is required"); valid = false;
  } else if (demoMessage.length < 10) {
    showError("demoMessage", "Message must be at least 10 characters long"); valid = false;
  }

  if (valid) {
    const reqBody = {
      name: fullName, mobileNum: phoneNum, userID: '+91' + phoneNum, emID: emailId, message: demoMessage, eCode: "VRUE", cType: 'Demo'
    };
    fetch("https://vrub2bapi.vreserveu.com/vrub2b/swit/admin/cust/contact/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reqBody),
    }).then(resObj => {
      resObj.json().then(rData => {
        if (rData.status === '200') {
          form.style.display = "none";
          const successDiv = document.getElementById("demothankYouMessage");
          successDiv.style.display = "block";
          const backBtn = document.getElementById("back-btn");
          backBtn.style.display = "block";
        } else {
          const errorDiv = document.getElementById("demoformMessage");
          errorDiv.textContent = "Contact Us form submission failed. Please try again.";
          errorDiv.style.color = "red";
          errorDiv.style.textAlign = 'center';
        }
      }).catch(error => {
        const errorDiv = document.getElementById("demoformMessage");
        errorDiv.textContent = "Contact Us form submission failed. Please try again.";
        errorDiv.style.color = "red";
        errorDiv.style.textAlign = 'center';
      });
    })
  }
});
document.getElementById("exploreModal").addEventListener("hidden.bs.modal", function () {
  form.reset();
  ["fullName", "phoneNum", "emailId", "demoMessage"].forEach(id => clearError(id));
});