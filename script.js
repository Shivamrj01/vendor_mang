document.querySelectorAll(".auth-form").forEach((form) => {
  const storageKey = `temp-form-data:${form.id}`;
  const controls = Array.from(form.querySelectorAll("input, select, textarea"))
    .filter((control) => control.name && control.type !== "password" && control.type !== "file");

  try {
    const savedData = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    controls.forEach((control) => {
      if (!Object.prototype.hasOwnProperty.call(savedData, control.name)) return;
      if (control.type === "checkbox") control.checked = savedData[control.name];
      else if (control.type === "radio") control.checked = control.value === savedData[control.name];
      else control.value = savedData[control.name];
    });
    const savedRange = form.querySelector("#work-range");
    const rangeLabel = form.querySelector("#range-value");
    if (savedRange && rangeLabel) rangeLabel.textContent = `${savedRange.value} km`;
  } catch (error) {
    console.error("Could not restore temporary form data.", error);
  }

  const saveFormData = () => {
    const savedData = {};
    controls.forEach((control) => {
      if (control.type === "checkbox") savedData[control.name] = control.checked;
      else if (control.type === "radio") {
        if (control.checked) savedData[control.name] = control.value;
      } else savedData[control.name] = control.value;
    });

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(savedData));
    } catch (error) {
      console.error("Could not save temporary form data.", error);
    }
  };

  form.addEventListener("input", saveFormData);
  form.addEventListener("change", saveFormData);
});

const registrationSwitch = document.querySelector(".registration-switch");
if (registrationSwitch) {
  const formWrap = registrationSwitch.closest(".form-wrap");
  const formPanel = registrationSwitch.closest(".form-panel");
  const vendorForm = document.querySelector("#register-form");
  const clientForm = document.querySelector("#client-form");
  const title = document.querySelector("#registration-title");
  const subtitle = document.querySelector("#registration-subtitle");

  registrationSwitch.querySelectorAll("[data-registration-type]").forEach((button) => {
    button.addEventListener("click", () => {
      const isVendor = button.dataset.registrationType === "vendor";
      vendorForm.classList.toggle("active", isVendor);
      clientForm.classList.toggle("active", !isVendor);
      formWrap.classList.toggle("register-mode", isVendor);
      formWrap.classList.toggle("client-mode", !isVendor);
      title.textContent = isVendor ? "Vendor registration" : "Client registration";
      subtitle.textContent = isVendor
        ? "Complete your profile to start receiving work opportunities."
        : "Create your client account to manage your projects.";

      registrationSwitch.querySelectorAll("[data-registration-type]").forEach((option) => {
        const selected = option === button;
        option.classList.toggle("active", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      formPanel.scrollTop = 0;
    });
  });
}

const workRange = document.querySelector("#work-range");
const rangeValue = document.querySelector("#range-value");
if (workRange && rangeValue) {
  workRange.addEventListener("input", () => {
    rangeValue.textContent = `${workRange.value} km`;
  });
}

document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });
});

document.querySelectorAll(".auth-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    form.querySelectorAll("[required]").forEach((field) => {
      const holder = field.closest(".field") || field.closest(".check-row");
      const error = holder?.querySelector(".error");

      if (field.type === "checkbox" && !field.checked) {
        valid = false;
        if (holder) holder.style.color = "var(--error)";
      } else if (field.type === "checkbox") {
        if (holder) holder.style.color = "";
      } else if (!field.checkValidity()) {
        valid = false;
        if (holder) {
          holder.classList.add("invalid");
          if (error) {
            if (field.validity.valueMissing) error.textContent = "This field is required.";
            else if (field.validity.typeMismatch) error.textContent = "Enter a valid email address.";
            else if (field.validity.tooShort) error.textContent = "Use at least 8 characters.";
          }
        }
      } else if (holder) {
        holder.classList.remove("invalid");
        if (error) error.textContent = "";
      }
    });

    if (valid) {
      const button = form.querySelector(".submit-button");
      const original = button.innerHTML;
      button.textContent = form.id === "login-form" ? "Logged in ✓" : "Registration submitted ✓";
      setTimeout(() => { button.innerHTML = original; }, 1800);
    }
  });

  form.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => {
      const holder = input.closest(".field");
      if (holder) {
        holder.classList.remove("invalid");
        const error = holder.querySelector(".error");
        if (error) error.textContent = "";
      }
    });
  });
});

document.querySelector(".theme-button").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
