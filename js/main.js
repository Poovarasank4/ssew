(function () {
  "use strict";

  var dataScript = document.querySelector("script[src*='site-data.js']");
  var siteRoot = new URL("../", dataScript.src);

  function assetUrl(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.indexOf("data:") === 0) return path;
    var clean = path.charAt(0) === "/" ? path.slice(1) : path;
    return new URL(clean, siteRoot).href;
  }

  function isPlaceholder(value) {
    if (!value) return true;
    return value.indexOf("[") !== -1 || value.indexOf("PLACEHOLDER") !== -1;
  }

  function phoneHref(value) {
    var digits = String(value).replace(/\D/g, "");
    if (digits.length === 10) return "tel:+91" + digits;
    return "tel:" + digits;
  }

  function fillContact(key, value, kind) {
    if (!value || (Array.isArray(value) && !value.length)) return;
    document.querySelectorAll("[data-contact='" + key + "']").forEach(function (node) {
      node.replaceChildren();
      if (kind === "tel") {
        var numbers = Array.isArray(value) ? value : [value];
        numbers.forEach(function (raw) {
          var text = String(raw).trim();
          if (!text) return;
          if (node.childNodes.length) node.appendChild(document.createTextNode(", "));
          if (isPlaceholder(text)) {
            node.appendChild(document.createTextNode(text));
            return;
          }
          var tel = document.createElement("a");
          tel.href = phoneHref(text);
          tel.textContent = text;
          node.appendChild(tel);
        });
        return;
      }
      if (kind === "mailto" && !isPlaceholder(value) && value.indexOf("@") !== -1) {
        var mail = document.createElement("a");
        mail.href = "mailto:" + value.trim();
        mail.textContent = value.trim();
        node.appendChild(mail);
        return;
      }
      node.textContent = value;
    });
  }

  function applyContact() {
    var company = window.SITE.company || {};
    fillContact("phone", company.phone, "tel");
    fillContact("email", company.email, "mailto");
    fillContact("address", company.address, "text");
    fillContact("service-area", company.serviceArea, "text");

    document.querySelectorAll("[data-contact='licence']").forEach(function (node) {
      if (!company.licence) return;
      node.hidden = false;
      node.textContent = "Licence / registration: " + company.licence;
    });
  }

  function applyStats() {
    var stats = window.SITE.stats || [];
    document.querySelectorAll("[data-stat]").forEach(function (node) {
      var index = Number(node.getAttribute("data-stat"));
      if (stats[index] && stats[index].value) {
        node.textContent = stats[index].value;
      }
    });
  }

  function markFallback(img) {
    var media = img.closest(".media");
    if (media) media.classList.add("is-fallback");
  }

  function showPhoto(img, url) {
    if (!url || img.src === url) return;
    var loader = new Image();
    loader.onload = function () {
      img.src = url;
      var media = img.closest(".media");
      if (media) media.classList.remove("is-fallback");
    };
    loader.onerror = function () {
      markFallback(img);
    };
    loader.src = url;
  }

  function resolveAsset(key) {
    var images = window.SITE.images || {};
    var fallbacks = window.SITE.fallbacks || {};
    if (key === "logo") {
      return { primary: images.logo, fallback: fallbacks.logo };
    }
    if (key === "hero") {
      return { primary: images.hero, fallback: fallbacks.hero };
    }
    if (key.indexOf("service:") === 0) {
      var id = key.slice("service:".length);
      return {
        primary: images.services ? images.services[id] : "",
        fallback: fallbacks.services ? fallbacks.services[id] : ""
      };
    }
    return null;
  }

  function bindAssets() {
    document.querySelectorAll("img[data-asset]").forEach(function (img) {
      var spec = resolveAsset(img.getAttribute("data-asset"));
      if (!spec || !spec.primary) return;
      showPhoto(img, assetUrl(spec.primary));
    });
  }

  function createProjectCard(project, detailed) {
    var article = document.createElement("article");
    article.className = "project-card";
    article.dataset.category = project.category || "";

    var media = document.createElement("div");
    media.className = "media media--project";

    var img = document.createElement("img");
    img.alt = project.alt || "Project photograph to be added";
    img.width = 800;
    img.height = 600;
    img.loading = "lazy";
    img.decoding = "async";
    if (project.fallback) img.src = assetUrl(project.fallback);
    if (project.image) showPhoto(img, assetUrl(project.image));
    else markFallback(img);
    media.appendChild(img);

    var body = document.createElement("div");
    body.className = "project-card__body";

    var category = document.createElement("p");
    category.className = "project-card__cat";
    category.textContent = project.category || "";

    var title = document.createElement(detailed ? "h2" : "h3");
    title.textContent = project.name || "[Project name]";

    var meta = document.createElement("p");
    meta.className = "project-card__meta";
    var bits = [];
    if (project.location) bits.push(project.location);
    if (project.year) bits.push(project.year);
    meta.textContent = bits.join(" · ");

    body.appendChild(category);
    body.appendChild(title);
    body.appendChild(meta);

    if (detailed && project.description) {
      var description = document.createElement("p");
      description.className = "project-card__desc";
      description.textContent = project.description;
      body.appendChild(description);
    }

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function renderProjects() {
    var projects = window.SITE.projects || [];
    document.querySelectorAll("[data-project-grid]").forEach(function (grid) {
      var detailed = grid.getAttribute("data-project-grid") === "detailed";
      var fragment = document.createDocumentFragment();
      projects.forEach(function (project) {
        fragment.appendChild(createProjectCard(project, detailed));
      });
      grid.replaceChildren(fragment);
    });
  }

  function setupFilters() {
    var bar = document.querySelector("[data-project-filters]");
    if (!bar) return;
    var empty = document.querySelector("[data-filter-empty]");

    bar.addEventListener("click", function (event) {
      var button = event.target.closest("[data-filter]");
      if (!button) return;
      var filter = button.getAttribute("data-filter");

      bar.querySelectorAll("[data-filter]").forEach(function (item) {
        var active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", active ? "true" : "false");
      });

      var visible = 0;
      document.querySelectorAll(".project-card").forEach(function (card) {
        var show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (empty) empty.hidden = visible !== 0;
    });
  }

  function closeNav(toggle, nav) {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.contains("is-open");
      if (open) {
        closeNav(toggle, nav);
        return;
      }
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      document.body.classList.add("nav-open");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav(toggle, nav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav(toggle, nav);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeNav(toggle, nav);
    });
  }

  function isPreviewHost() {
    if (location.protocol === "file:") return true;
    var host = location.hostname;
    if (!host || host === "localhost" || host === "127.0.0.1" || host === "::1") return true;
    if (/^192\.168\./.test(host) || /^10\./.test(host)) return true;
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return true;
    return false;
  }

  function setStatus(form, message, type) {
    var status = form.querySelector(".form-status");
    if (!status) return;
    status.hidden = false;
    status.textContent = message;
    status.classList.remove("is-error", "is-success", "is-notice");
    if (type === "error") status.classList.add("is-error");
    else if (type === "success") status.classList.add("is-success");
    else status.classList.add("is-notice");
  }

  function fieldError(input, message) {
    if (!input || !input.id) return;
    var error = document.getElementById(input.id + "-error");
    if (!error) return;
    if (message) {
      error.hidden = false;
      error.textContent = message;
      input.setAttribute("aria-invalid", "true");
    } else {
      error.hidden = true;
      error.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  function validPhone(value) {
    var digits = value.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    return true;
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateForm(form) {
    var valid = true;
    var name = form.elements["name"];
    var phone = form.elements.phone;
    var email = form.elements.email;
    var work = form.elements["work-type"];
    var locationField = form.elements["project-location"];
    var details = form.elements.details;

    if (name.value.trim().length < 2) {
      fieldError(name, "Enter your name.");
      valid = false;
    } else {
      fieldError(name, "");
    }

    if (!validPhone(phone.value.trim())) {
      fieldError(phone, "Enter a valid phone number with at least 10 digits.");
      valid = false;
    } else {
      fieldError(phone, "");
    }

    var emailValue = email.value.trim();
    if (emailValue && !validEmail(emailValue)) {
      fieldError(email, "Enter a valid email address, or leave this blank.");
      valid = false;
    } else {
      fieldError(email, "");
    }

    if (!work.value) {
      fieldError(work, "Select the type of work.");
      valid = false;
    } else {
      fieldError(work, "");
    }

    if (locationField.value.trim().length < 2) {
      fieldError(locationField, "Enter the project location.");
      valid = false;
    } else {
      fieldError(locationField, "");
    }

    if (details.value.trim().length < 10) {
      fieldError(details, "Describe the work in at least a sentence.");
      valid = false;
    } else {
      fieldError(details, "");
    }

    return valid;
  }

  function setupForms() {
    var selectedService = "";
    try {
      selectedService = new URLSearchParams(window.location.search).get("service") || "";
    } catch (error) {
      selectedService = "";
    }

    document.querySelectorAll(".enquiry-form").forEach(function (form) {
      var work = form.elements["work-type"];
      if (selectedService && work) {
        Array.prototype.forEach.call(work.options, function (option) {
          if (option.value === selectedService) work.value = selectedService;
        });
      }

      Array.prototype.forEach.call(form.elements, function (field) {
        var clear = function () {
          fieldError(field, "");
        };
        field.addEventListener("input", clear);
        field.addEventListener("change", clear);
      });

      form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validateForm(form)) {
          setStatus(form, "Please correct the highlighted fields.", "error");
          var firstInvalid = form.querySelector("[aria-invalid='true']");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var bot = form.elements["bot-field"];
        if (bot && bot.value) {
          form.reset();
          setStatus(form, "Your enquiry has been sent. The team will get back to you to discuss the work.", "success");
          return;
        }

        if (isPreviewHost()) {
          setStatus(
            form,
            "The details are filled in correctly, but this preview does not send the enquiry. After the site is deployed on Netlify, the same form delivers messages through Netlify Forms. Nothing has been sent.",
            "notice"
          );
          return;
        }

        var submitButton = form.querySelector("[type='submit']");
        if (submitButton) submitButton.disabled = true;

        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString()
        })
          .then(function (response) {
            if (!response.ok) throw new Error("Form post failed");
            form.reset();
            setStatus(form, "Your enquiry has been sent. The team will get back to you to discuss the work.", "success");
          })
          .catch(function () {
            setStatus(
              form,
              "The enquiry could not be sent. Please try again in a moment, or use the phone number or email once those details are published.",
              "error"
            );
          })
          .then(function () {
            if (submitButton) submitButton.disabled = false;
          });
      });
    });
  }

  function applyYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = year;
    });
  }

  applyContact();
  applyStats();
  bindAssets();
  renderProjects();
  setupFilters();
  setupNav();
  setupForms();
  applyYear();
})();
