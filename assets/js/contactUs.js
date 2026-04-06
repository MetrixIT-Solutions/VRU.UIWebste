function initCaps(val) {
  return val.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
}
function onlyLowercase(val) {
  return val.replace(/\s/g, '').toLowerCase();
}
function onlyDigits(val) {
  return val.replace(/[^\d+ ]/g, '');;
}
function firstCharCaps(val) {
  return val.charAt(0).toUpperCase() + val.slice(1);
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cs_form");
  const backBtn = document.getElementById("back-btn");
  const successDiv = document.getElementById("thankYouMessage");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("mobNum");
  const subjectInput = document.getElementById("subject");
  const msgInput = document.getElementById("msg");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const msgError = document.getElementById("msgError");

  // Clear error and remove red border on input
  nameInput.addEventListener('input', () => {
    nameInput.value = initCaps(nameInput.value);
    clearError(nameInput);
  });

  emailInput.addEventListener('input', () => {
    emailInput.value = onlyLowercase(emailInput.value);
    clearError(emailInput);
  });

  phoneInput.addEventListener('input', () => {
    phoneInput.value = onlyDigits(phoneInput.value);
    clearError(phoneInput);
  });

  subjectInput.addEventListener('input', () => {
    subjectInput.value = initCaps(subjectInput.value);
    clearError(subjectInput);
  });

  msgInput.addEventListener('input', () => {
    msgInput.value = firstCharCaps(msgInput.value)
    clearError(msgInput);
  });

  function clearError(input) {
    if (input === nameInput) {
      nameError.textContent = "";
      nameInput.classList.remove("input-error");
    } else if (input === emailInput) {
      emailError.textContent = "";
      emailInput.classList.remove("input-error");
    } else if (input === phoneInput) {
      phoneError.textContent = "";
      phoneInput.classList.remove("input-error");
    } else if (input === msgInput) {
      msgError.textContent = "";
      msgInput.classList.remove("input-error");
    }
  }

  function validateForm() {
    let valid = true;
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/;

    clearError(nameInput);
    clearError(emailInput);
    clearError(phoneInput);
    clearError(subjectInput);
    clearError(msgInput);

    if (nameInput.value.trim() === "") {
      nameError.textContent = "Full Name is required.";
      nameInput.classList.add("input-error");
      valid = false;
    } else if (emailInput.value.trim() === "") {
      emailError.textContent = "Email is required.";
      emailInput.classList.add("input-error");
      valid = false;
    } else if (phoneInput.value.trim() === "") {
      phoneError.textContent = "Mobile Number is required.";
      phoneInput.classList.add("input-error");
      valid = false;
    } else if (!emailValid.test(emailInput.value.trim())) {
      emailError.textContent = "Enter a valid email address.";
      emailInput.classList.add("input-error");
      valid = false;
    } else if (msgInput.value.trim() === "") {
      msgError.textContent = "Message is required.";
      msgInput.classList.add("input-error");
      valid = false;
    } else return valid;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateForm()) {
      const name = nameInput.value.trim();
      const emID = emailInput.value.trim();
      const mobileNum = phoneInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = msgInput.value.trim();
      const reqBody = {
        name, mobileNum, userID: '+91' + mobileNum, emID, message: subject ? subject + '-' + message : message, eCode: "VRUE",
      };
      fetch("https://vrub2bapi.vreserveu.com/vrub2b/swit/admin/cust/contact/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reqBody),
      }).then(resObj => {
        resObj.json().then(rData => {        
        if (rData.status == '200') {
          form.style.display = "none";
          const successDiv = document.getElementById("thankYouMessage");
          successDiv.style.display = "block";
          const backBtn = document.getElementById("back-btn");
          backBtn.style.display = "block";
        } else {
          const errorDiv = document.getElementById("formMessage");
          errorDiv.textContent = "Contact Us form submission failed. Please try again.";
          errorDiv.style.color = "red";
          errorDiv.style.textAlign = 'center';
        }
      }).catch(error => {
        const errorDiv = document.getElementById("formMessage");
        errorDiv.textContent = "Contact Us form submission failed. Please try again.";
        errorDiv.style.color = "red";
        errorDiv.style.textAlign = 'center';
      });
    })
    }
  });
  backBtn.addEventListener("click", function () {
    const errorDiv = document.getElementById("formMessage");
    form.style.removeProperty("display");
    form.classList.add("row");
    successDiv.style.display = "none";
    backBtn.style.display = "none";
    errorDiv.textContent = "";
    form.reset();
  });
});
document.addEventListener("DOMContentLoaded", function() {
  const billingSwitch = document.getElementById('billingSwitchJS');
  if (!billingSwitch.checked) {
    billingSwitch.checked = true;
  }
  toggleBillingCycle();
});

function toggleBillingCycle() {
  const isYearly = document.getElementById('billingSwitchJS').checked;
  const priceElements = document.querySelectorAll('.cs_price_value');

  const oldStandardElement = document.getElementById('oldPriceStandard');
  const oldAdvancedElement = document.getElementById('oldPriceAdvanced');
  const oldPremiumElement = document.getElementById('oldPricePremium');

  priceElements.forEach(function (price) {
    const monthlyPrice = price.getAttribute('data-monthly');
    const yearlyPrice = price.getAttribute('data-yearly');

    if (isYearly) {
      price.innerHTML = yearlyPrice;
      oldStandardElement.style.display = "inline";
      oldAdvancedElement.style.display = "inline";
      oldPremiumElement.style.display = "inline";
    } else {
      price.innerHTML = monthlyPrice;
      oldStandardElement.style.display = "none";
      oldAdvancedElement.style.display = "none";
      oldPremiumElement.style.display = "none";
    }
  });
}