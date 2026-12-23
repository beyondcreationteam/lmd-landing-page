/* Contact form -> LMD inquiry API.
   Display and field names stay as they are. This only replaces the
   Contact Form 7 submit. Do not POST to the API from tests. */
(function () {
  "use strict";

  /* Change destination ids and countryId here when the client confirms them.
     Golden Visa uses LMD's greece-residential id until then.
     countryId 3 is Greece. */
  var LMD_INQUIRY = {
    endpoint: "https://api.lmd.com.eg/api/inquiry",
    type: "destination_inquiry",
    countryId: 3,
    projects: {
      "Archimidious 5": 3,
      "Karaiskaki 15": 6,
      "The Reeds": 28,
      "Golden Visa": 7
    },
    /* Section id (or in-page hash) -> dropdown value */
    sections: {
      karaiskaki: "Karaiskaki 15",
      archimidous: "Archimidious 5",
      "the-reeds": "The Reeds",
      golden: "Golden Visa"
    }
  };

  var FORM_SELECTOR = "#Contactus .wpcf7-form";
  var THANK_YOU = "Thank you for your message. It has been sent.";
  var GENERAL_ERROR = "There was an error trying to send your message. Please try again later.";
  var SENDING = "Sending your message…";

  var API_FIELD_TO_INPUT = {
    first_name: "your-name",
    last_name: "your-name",
    email: "your-email",
    mobile: "your-phone",
    country_code: "your-phone",
    phone_number_no_code: "your-phone",
    destination_id: "your-project"
  };

  function ready(fn) {
    if (window.jQuery) {
      window.jQuery(fn);
    } else if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function formEl() {
    return document.querySelector(FORM_SELECTOR);
  }

  function projectSelect(form) {
    return form.querySelector('select[name="your-project"]');
  }

  function setProject(value) {
    var form = formEl();
    if (!form || !Object.prototype.hasOwnProperty.call(LMD_INQUIRY.projects, value)) return;
    var select = projectSelect(form);
    if (!select) return;
    select.value = value;
  }

  function projectFromHash(href) {
    var hash = "";
    if (!href) return null;
    if (href.charAt(0) === "#") hash = href.slice(1);
    else {
      var pos = href.indexOf("#");
      if (pos !== -1) hash = href.slice(pos + 1);
    }
    return LMD_INQUIRY.sections[hash] || null;
  }

  /* Section ids sit on the wordmark block. The inquire / brochure buttons
     are in the following block, so walk ancestors and then previous siblings. */
  function projectFromLink(link) {
    var fromHash = projectFromHash(link.getAttribute("href") || "");
    if (fromHash) return fromHash;

    var node = link;
    while (node) {
      if (node.id && LMD_INQUIRY.sections[node.id]) return LMD_INQUIRY.sections[node.id];
      var sib = node.previousElementSibling;
      while (sib) {
        if (sib.id && LMD_INQUIRY.sections[sib.id]) return LMD_INQUIRY.sections[sib.id];
        sib = sib.previousElementSibling;
      }
      node = node.parentElement;
    }
    return null;
  }

  function bindProjectContext() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest("a[href]") : null;
      if (!link) return;
      var project = projectFromLink(link);
      if (project) setProject(project);
    }, true);

    function fromHash() {
      var id = (window.location.hash || "").replace(/^#/, "");
      if (LMD_INQUIRY.sections[id]) setProject(LMD_INQUIRY.sections[id]);
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  function clearFieldErrors(form) {
    var tips = form.querySelectorAll(".wpcf7-not-valid-tip");
    for (var i = 0; i < tips.length; i++) tips[i].parentNode.removeChild(tips[i]);
    var controls = form.querySelectorAll(".wpcf7-not-valid");
    for (var j = 0; j < controls.length; j++) {
      controls[j].classList.remove("wpcf7-not-valid");
      controls[j].setAttribute("aria-invalid", "false");
    }
  }

  function showFieldError(form, fieldName, message) {
    var wrap = form.querySelector('.wpcf7-form-control-wrap[data-name="' + fieldName + '"]');
    if (!wrap) return false;
    var control = wrap.querySelector("input, select, textarea");
    if (control) {
      control.classList.add("wpcf7-not-valid");
      control.setAttribute("aria-invalid", "true");
    }
    var existing = wrap.querySelector(".wpcf7-not-valid-tip");
    if (existing) {
      existing.textContent = existing.textContent + " " + message;
      return true;
    }
    var tip = document.createElement("span");
    tip.className = "wpcf7-not-valid-tip";
    tip.setAttribute("role", "alert");
    tip.textContent = message;
    wrap.appendChild(tip);
    return true;
  }

  function showResponse(form, state, message) {
    form.classList.remove("init", "submitting", "invalid", "failed", "sent");
    form.classList.add(state);
    var output = form.querySelector(".wpcf7-response-output");
    if (output) {
      output.textContent = message || "";
      output.setAttribute("aria-hidden", message ? "false" : "true");
    }
    var live = document.querySelector("#Contactus .screen-reader-response p");
    if (live) live.textContent = message || "";
  }

  function splitName(raw) {
    var parts = String(raw || "").trim().split(/\s+/).filter(Boolean);
    return {
      parts: parts,
      first: parts[0] || "",
      last: parts.slice(1).join(" ")
    };
  }

  function emailOk(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
  }

  function readPhone(input) {
    var $ = window.jQuery;
    var data = {};
    if ($ && $.fn && $.fn.intlTelInput) {
      try {
        data = $(input).intlTelInput("getSelectedCountryData") || {};
      } catch (err) {
        data = {};
      }
    }
    var dial = String(data.dialCode || "").replace(/\D/g, "");
    var iso2 = data.iso2 || "";
    var raw = String(input.value || "").trim();
    var digits = raw.replace(/\D/g, "");
    var national = digits;
    if (dial && raw.charAt(0) === "+" && digits.indexOf(dial) === 0) {
      national = digits.slice(dial.length);
    }
    return {
      iso2: iso2,
      country_code: dial,
      phone_number_no_code: national,
      mobile: dial && national ? "+" + dial + national : ""
    };
  }

  function phoneLengthOk(phone) {
    if (!phone.mobile || !phone.country_code || !phone.phone_number_no_code) return false;
    if (window.intlTelInputUtils && phone.iso2) {
      return window.intlTelInputUtils.isValidNumber(phone.mobile, phone.iso2) === true;
    }
    return false;
  }

  function validate(form) {
    clearFieldErrors(form);
    var errors = {};
    var name = form.querySelector('[name="your-name"]');
    var email = form.querySelector('[name="your-email"]');
    var phoneInput = form.querySelector('[name="your-phone"]');
    var project = projectSelect(form);
    var nameValue = name ? name.value : "";
    var split = splitName(nameValue);

    if (!nameValue.trim()) {
      errors["your-name"] = "Name is required.";
    } else if (split.parts.length < 2) {
      errors["your-name"] = "Please enter your full name.";
    } else if (split.first.length < 2) {
      errors["your-name"] = "First name must be at least 2 characters.";
    } else if (split.last.length < 2) {
      errors["your-name"] = "Last name must be at least 2 characters.";
    }

    var emailValue = email ? email.value.trim() : "";
    if (!emailValue) errors["your-email"] = "Email is required.";
    else if (!emailOk(emailValue)) errors["your-email"] = "Invalid email format.";

    var phone = readPhone(phoneInput);
    if (!phone.phone_number_no_code) errors["your-phone"] = "Phone number is required.";
    else if (!phoneLengthOk(phone)) errors["your-phone"] = "Invalid phone number length for selected country.";

    var projectValue = project ? project.value : "";
    if (!projectValue) errors["your-project"] = "Please select an inquiry.";
    else if (!Object.prototype.hasOwnProperty.call(LMD_INQUIRY.projects, projectValue)) {
      errors["your-project"] = "Please select an inquiry.";
    }

    var names = Object.keys(errors);
    for (var i = 0; i < names.length; i++) showFieldError(form, names[i], errors[names[i]]);
    if (names.length) {
      showResponse(form, "invalid", "One or more fields have an error. Please check and try again.");
      return null;
    }

    return {
      first_name: split.first,
      last_name: split.last,
      email: emailValue,
      phone: phone,
      destination_id: String(LMD_INQUIRY.projects[projectValue])
    };
  }

  function buildFormData(payload) {
    var body = new FormData();
    body.append("first_name", payload.first_name);
    body.append("last_name", payload.last_name);
    body.append("mobile", payload.phone.mobile);
    body.append("country_code", payload.phone.country_code);
    body.append("phone_number_no_code", payload.phone.phone_number_no_code);
    body.append("email", payload.email);
    body.append("type", LMD_INQUIRY.type);
    body.append("destination_id", payload.destination_id);
    body.append("country_id", String(LMD_INQUIRY.countryId));
    return body;
  }

  function messagesFrom(value) {
    if (Array.isArray(value)) return value.filter(Boolean).map(String);
    if (value == null || value === "") return [];
    if (typeof value === "string") return [value];
    return [String(value)];
  }

  function hasApiErrors(data) {
    var errors = data && data.errors;
    if (!errors) return false;
    if (Array.isArray(errors)) return errors.length > 0;
    if (typeof errors === "object") return Object.keys(errors).length > 0;
    return true;
  }

  function applyApiErrors(form, data) {
    var errors = data && data.errors;
    if (!errors || typeof errors !== "object" || Array.isArray(errors)) {
      showResponse(form, "failed", GENERAL_ERROR);
      return;
    }
    var keys = Object.keys(errors);
    if (!keys.length) {
      showResponse(form, "failed", GENERAL_ERROR);
      return;
    }
    var mapped = false;
    var unmapped = [];
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var text = messagesFrom(errors[key]).join(" ");
      if (!text) continue;
      var field = API_FIELD_TO_INPUT[key];
      if (field && showFieldError(form, field, text)) mapped = true;
      else unmapped.push(text);
    }
    if (mapped && !unmapped.length) {
      showResponse(form, "invalid", "One or more fields have an error. Please check and try again.");
      return;
    }
    if (mapped && unmapped.length) {
      showResponse(form, "invalid", unmapped.join(" "));
      return;
    }
    showResponse(form, "failed", unmapped.join(" ") || (data && data.message) || GENERAL_ERROR);
  }

  function setSubmitting(form, busy) {
    var button = form.querySelector('input[type="submit"], button[type="submit"]');
    if (!button) return;
    if (busy) {
      if (!button.getAttribute("data-lmd-label")) {
        button.setAttribute("data-lmd-label", button.value || "Submit");
      }
      button.value = "Sending…";
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
    } else {
      var label = button.getAttribute("data-lmd-label");
      if (label) button.value = label;
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    var form = event.currentTarget;
    if (form.getAttribute("data-lmd-sending") === "1") return;
    var payload = validate(form);
    if (!payload) return;

    var body = buildFormData(payload);
    form.setAttribute("data-lmd-sending", "1");
    setSubmitting(form, true);
    showResponse(form, "submitting", SENDING);

    fetch(LMD_INQUIRY.endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-Language": "en",
        "x-custom-domain": window.location.hostname
      },
      body: body
    }).then(function (response) {
      return response.text().then(function (text) {
        var data = null;
        if (text) {
          try { data = JSON.parse(text); } catch (err) { data = null; }
        }
        if (response.ok && !hasApiErrors(data)) {
          form.reset();
          clearFieldErrors(form);
          showResponse(form, "sent", THANK_YOU);
          return;
        }
        if (hasApiErrors(data)) applyApiErrors(form, data);
        else showResponse(form, "failed", GENERAL_ERROR);
      });
    }).catch(function () {
      showResponse(form, "failed", GENERAL_ERROR);
    }).then(function () {
      form.removeAttribute("data-lmd-sending");
      setSubmitting(form, false);
    });
  }

  ready(function () {
    bindProjectContext();
    var form = formEl();
    if (!form) return;
    form.addEventListener("submit", onSubmit);
  });

  window.LMD_INQUIRY = LMD_INQUIRY;
})();
