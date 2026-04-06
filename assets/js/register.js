document.addEventListener('DOMContentLoaded', function () {
  const registerForm = document.querySelector('div[data-modal="register"] form');
  const errorMessagesContainer = document.getElementById('error-messages');
  const inputs = registerForm.querySelectorAll('input, textarea, select');
  const registerModalContainer = document.querySelector('div[data-modal="register"] .cs_modal_container');
  const registerFormContent = document.getElementById('register-form-content');
  const originalRegisterFormContent = registerFormContent ? registerFormContent.innerHTML : '';

  const indianStates = [
      { "name": "Andhra Pradesh", "code": "AP" },
      { "name": "Arunachal Pradesh", "code": "AR" },
      { "name": "Assam", "code": "AS" },
      { "name": "Bihar", "code": "BR" },
      { "name": "Chhattisgarh", "code": "CG" },
      { "name": "Goa", "code": "GA" },
      { "name": "Gujarat", "code": "GJ" },
      { "name": "Haryana", "code": "HR" },
      { "name": "Himachal Pradesh", "code": "HP" },
      { "name": "Jharkhand", "code": "JH" },
      { "name": "Karnataka", "code": "KA" },
      { "name": "Kerala", "code": "KL" },
      { "name": "Madhya Pradesh", "code": "MP" },
      { "name": "Maharashtra", "code": "MH" },
      { "name": "Manipur", "code": "MN" },
      { "name": "Meghalaya", "code": "ML" },
      { "name": "Mizoram", "code": "MZ" },
      { "name": "Nagaland", "code": "NL" },
      { "name": "Odisha", "code": "OD" },
      { "name": "Punjab", "code": "PB" },
      { "name": "Rajasthan", "code": "RJ" },
      { "name": "Sikkim", "code": "SK" },
      { "name": "Tamil Nadu", "code": "TN" },
      { "name": "Telangana", "code": "TS" },
      { "name": "Tripura", "code": "TR" },
      { "name": "Uttar Pradesh", "code": "UP" },
      { "name": "Uttarakhand", "code": "UK" },
      { "name": "West Bengal", "code": "WB" },
      { "name": "Andaman and Nicobar Islands", "code": "AN" },
      { "name": "Chandigarh", "code": "CH" },
      { "name": "Dadra and Nagar Haveli and Daman and Diu", "code": "DNHDD" },
      { "name": "Delhi", "code": "DL" },
      { "name": "Jammu and Kashmir", "code": "JK" },
      { "name": "Ladakh", "code": "LA" },
      { "name": "Lakshadweep", "code": "LD" },
      { "name": "Puducherry", "code": "PY" }
    ];

  const stateSelect = document.getElementById('state');
  if (stateSelect) {
    indianStates.forEach(state => {
      const option = document.createElement('option');
      option.value = state.code;
      option.textContent = state.name;
      stateSelect.appendChild(option);
    });
  } 

  const oNameInput = document.getElementById('oName');
  if (oNameInput) {
    oNameInput.addEventListener('input', function () {
      let value = this.value;
      value = value.replace(/\b\w/g, char => char.toUpperCase());
      this.value = value;
    });
  }

  const mobNoInput = document.getElementById('mobNo');
  if (mobNoInput) {
    mobNoInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, ''); 
    });
  }

  const altMobNoInput = document.getElementById('altMobNo');
  if (altMobNoInput) {
    altMobNoInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, ''); 
    });
  }

  function resetRegisterModal() {
    if (registerFormContent) {
      registerFormContent.innerHTML = originalRegisterFormContent;
      const stateSelect = document.getElementById('state');
      if (stateSelect) {
        while (stateSelect.options.length > 1) {
          stateSelect.remove(1);
        }
        indianStates.forEach(state => {
          const option = document.createElement('option');
          option.value = state.code;
          option.textContent = state.name;
          stateSelect.appendChild(option);
        });
      }
      const formToReset = registerFormContent.querySelector('form');
      if (formToReset) {
        formToReset.reset();
      }
      errorMessagesContainer.innerHTML = '';
    }
  }

  const registerModal = document.querySelector('div[data-modal="register"]');
  if (registerModal) {
    const observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!registerModal.classList.contains('active')) {
            resetRegisterModal();
          }
        }
      }
    });
    observer.observe(registerModal, { attributes: true });
  }

  if (registerForm) {
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        errorMessagesContainer.innerHTML = '';
      });
    });

    registerForm.addEventListener('submit', function (event) {
      event.preventDefault();

      errorMessagesContainer.innerHTML = '';

      const oName = document.getElementById('oName').value.trim();
      if (oName === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Organization Name is required.</p>';
        return;
      }

      const oCode = document.getElementById('oCode').value.trim();
      if (oCode === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Organization Code is required.</p>';
        return;
      }

      const aboutO = document.getElementById('aboutO').value.trim();
      if (aboutO === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">About Organization is required.</p>';
        return;
      }

      const subPlan = document.getElementById('subPlan').value;
      if (subPlan === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Subscription Plan is required.</p>';
        return;
      }

      const countryCode = document.getElementById('countryCode').value;
      const mobNo = document.getElementById('mobNo').value.trim();
      if (mobNo === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Mobile Number is required.</p>';
        return;
      } else if (!/^\d{10}$/.test(mobNo)) {
        errorMessagesContainer.innerHTML = '<p class="error-message">Mobile Number must be 10 digits.</p>';
        return;
      }

      const email = document.getElementById('email').value.trim();
      if (email === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Email is required.</p>';
        return;
      } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        errorMessagesContainer.innerHTML = '<p class="error-message">Invalid email format.</p>';
        return;
      }


      const houseNo = document.getElementById('houseNo').value.trim();
      if (houseNo === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">House No / Building Name is required.</p>';
        return;
      }

      const street = document.getElementById('street').value.trim();
      if (street === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Area / Street is required.</p>';
        return;
      }

      const selectedStateCode = stateSelect.value;
      const selectedStateName = stateSelect.options[stateSelect.selectedIndex].textContent;

      if (selectedStateCode === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">State is required.</p>';
        return;
      }

      const district = document.getElementById('district').value.trim();
      if (district === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">District is required.</p>';
        return;
      }

      const zipCode = document.getElementById('zipCode').value.trim();
      if (zipCode === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Zip / Pincode is required.</p>';
        return;
      }

      const altMobNo = document.getElementById('altMobNo').value.trim();
      if (altMobNo !== '' && !/^\d{10}$/.test(altMobNo)) {
        errorMessagesContainer.innerHTML = '<p class="error-message">Alternate Mobile Number must be 10 digits.</p>';
        return;
      }

      const altEmail = document.getElementById('altEmail').value.trim();
      if (altEmail !== '' && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(altEmail)) {
        errorMessagesContainer.innerHTML = '<p class="error-message">Invalid alternate email format.</p>';
        return;
      }

      const password = document.getElementById('password').value;
      if (password === '') {
        errorMessagesContainer.innerHTML = '<p class="error-message">Password is required.</p>';
        return;
      } else if (password.length < 6) {
        errorMessagesContainer.innerHTML = '<p class="error-message">Password must be at least 6 characters long.</p>';
        return;
      }

      const terms = document.getElementById('terms').checked;
      if (!terms) {
        errorMessagesContainer.innerHTML = '<p class="error-message">Please accept the terms and conditions.</p>';
        return;
      }

      const formData = {
        oName: oName,
        oCode: oCode,
        mobCc: countryCode,
        mobNum: mobNo,
        mobCcNum: countryCode + mobNo,
        emID: email,
        altMobCc: document.getElementById('altCountryCode').value.trim(),
        altMobNum: altMobNo,
        altMobCcNum: document.getElementById('altCountryCode').value.trim() + altMobNo,
        altEmID: altEmail,
        doi: document.getElementById('doi').value.trim(),
        gst: document.getElementById('gst').value.trim(),
        pan: document.getElementById('pan').value.trim(),
        cin: document.getElementById('cin').value.trim(),
        tan: document.getElementById('tan').value.trim(),
        houseNum: houseNo,
        area: street,
        zip: zipCode,
        country: 'India',
        countryCode: 'IN',
        state: selectedStateName,
        stateCode: selectedStateCode,
        district: district,
        mandal: document.getElementById('mandal').value.trim(),
        about: aboutO,
        oPlan: subPlan,
        oobStatus: 'Requested'
      };

      fetch('https://vrub2bapi.vreserveu.com/vrub2b/swit/admin/orgs/onboarding/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
        .then(response => response.json())
        .then(data => {
          if (data.status == '200') {
            registerFormContent.innerHTML = `
                        <div class="cs_login_container text-center">
                            <h2 style="color: green;">You have registered successfully!</h2>
                            <p>Thank you for registering with VReserveYou.</p>
                        </div>
                        `;
          } else {
            errorMessagesContainer.innerHTML = '<p class="error-message">Registration failed. Please try again.</p>';
          }
        })
        .catch((error) => {
          errorMessagesContainer.innerHTML = '<p class="error-message">Registration failed. Please try again.</p>';
        });
    });
  }
});

const handleAccount = (type, id) => {
  let url = type === 'login' ? 'https://partners.vreserveu.com/' : 'https://partners.vreserveu.com/#/onboarding-request';
  window.open(url, "_blank");
}
const handlePlanClick = (plan) => {
  window.open(`https://partners.vreserveu.com/#/onboarding-request/${plan}`, "_blank");
}