(function () {
  "use strict";

  var data = window.SITE_DATA;
  var publications = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS.slice() : [];
  var activePublicationFilter = "All";

  if (!data) {
    return;
  }

  function selectAll(selector) {
    return Array.prototype.slice.call(document.querySelectorAll(selector));
  }

  function setTextFields() {
    var professor = data.professor || {};
    var specialization = Array.isArray(data.specialization) ? data.specialization : [];
    var architecture = Array.isArray(data.researchArchitecture) ? data.researchArchitecture : [];
    var fields = {
      labName: data.labName,
      professorName: professor.name,
      position: professor.position,
      university: professor.university,
      department: professor.department,
      specializationText: specialization.join(" · "),
      architectureText: architecture.map(function (item) { return item && item.name ? item.name : ""; }).filter(Boolean).join(" · "),
      mainCopy: data.mainCopy,
      researchIntroduction: data.researchIntroduction,
      researchQuestion: data.researchQuestion,
      aiScope: data.aiScope,
      aboutBio: data.aboutBio
    };

    Object.keys(fields).forEach(function (key) {
      selectAll('[data-site-field="' + key + '"]').forEach(function (element) {
        if (typeof fields[key] === "string") {
          element.textContent = fields[key];
        }
      });
    });

    selectAll("[data-current-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });

    var wordmark = document.querySelector(".wordmark");
    if (wordmark && typeof data.labName === "string") {
      wordmark.setAttribute("aria-label", data.labName + ", home");
    }
  }

  function makeElement(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (typeof text === "string") {
      element.textContent = text;
    }
    return element;
  }

  function makeEmptyState(message) {
    return makeElement("p", "empty-state", message);
  }

  function renderDomainCards() {
    var container = document.querySelector("[data-domain-cards]");
    if (!container || !Array.isArray(data.researchDomains)) {
      return;
    }

    container.replaceChildren();
    data.researchDomains.forEach(function (domain) {
      if (!domain || typeof domain !== "object") {
        return;
      }
      var card = makeElement("article", "domain-card");
      card.appendChild(makeElement("h2", "", domain.name));
      card.appendChild(makeElement("p", "", Array.isArray(domain.summary) ? domain.summary.join(" · ") : ""));
      container.appendChild(card);
    });
  }

  function renderArchitecture() {
    var container = document.querySelector("[data-architecture-cards]");
    if (!container || !Array.isArray(data.researchArchitecture)) {
      return;
    }

    container.replaceChildren();
    data.researchArchitecture.forEach(function (stage) {
      if (!stage || typeof stage !== "object") {
        return;
      }
      var card = makeElement("article", "architecture-card");
      card.appendChild(makeElement("h3", "", stage.name));
      card.appendChild(makeElement("p", "", stage.definition));
      container.appendChild(card);
    });
  }

  function renderDomainDetails() {
    var container = document.querySelector("[data-domain-details]");
    if (!container || !Array.isArray(data.researchDomains)) {
      return;
    }

    container.replaceChildren();
    data.researchDomains.forEach(function (domain) {
      if (!domain || typeof domain !== "object") {
        return;
      }
      var article = makeElement("article", "domain-detail");
      article.appendChild(makeElement("h3", "", domain.name));
      article.appendChild(makeElement("p", "", domain.description));

      var list = makeElement("ul");
      (Array.isArray(domain.topics) ? domain.topics : []).forEach(function (topic) {
        list.appendChild(makeElement("li", "", topic));
      });
      article.appendChild(list);
      container.appendChild(article);
    });
  }

  function isUsableUrl(value) {
    if (typeof value !== "string") {
      return false;
    }
    var trimmed = value.trim();
    if (!trimmed || trimmed.indexOf("[") !== -1 || !/^https:\/\/\S+$/i.test(trimmed)) {
      return false;
    }
    try {
      var parsed = new URL(trimmed);
      return parsed.protocol === "https:" && Boolean(parsed.hostname);
    } catch (error) {
      return false;
    }
  }

  function isUsableRelativePath(value) {
    if (typeof value !== "string") {
      return false;
    }
    var trimmed = value.trim();
    return Boolean(trimmed) &&
      trimmed.indexOf("[") === -1 &&
      !/^[a-z][a-z0-9+.-]*\s*:/i.test(trimmed) &&
      !/^[/\\]/.test(trimmed) &&
      !/(^|\/)\.\.(\/|$)/.test(trimmed) &&
      trimmed.indexOf("\\") === -1;
  }

  function makeExternalLink(label, url) {
    var link = makeElement("a", "", label);
    link.href = url.trim();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function renderProfileLinks() {
    var container = document.querySelector("[data-profile-links]");
    if (!container) {
      return;
    }

    container.replaceChildren();
    (Array.isArray(data.externalProfiles) ? data.externalProfiles : []).forEach(function (profile) {
      if (!profile || typeof profile !== "object") {
        return;
      }
      if (isUsableUrl(profile.url)) {
        container.appendChild(makeExternalLink(profile.label, profile.url));
      } else {
        container.appendChild(makeElement("span", "profile-link--placeholder", profile.label + " · " + profile.url));
      }
    });

    if (data.cv && isUsableRelativePath(data.cv.url)) {
      var cvLabel = data.cv.label + (data.cv.placeholder ? " · Placeholder PDF" : "");
      var cvLink = makeElement("a", "", cvLabel);
      cvLink.href = data.cv.url.trim();
      container.appendChild(cvLink);
    }
  }

  function renderProfilePhoto() {
    var container = document.querySelector("[data-profile-photo]");
    var photo = data.professor && data.professor.profilePhoto;
    if (!container || !photo || !photo.show || !isUsableRelativePath(photo.src)) {
      return;
    }

    var image = document.createElement("img");
    image.src = photo.src.trim();
    image.alt = photo.alt || "";
    image.addEventListener("error", function () {
      container.hidden = true;
      container.replaceChildren();
    });
    container.replaceChildren(image);
    container.hidden = false;
  }

  function renderEmail() {
    var container = document.querySelector("[data-email-action]");
    var email = data.professor && data.professor.email;
    if (!container) {
      return;
    }

    if (typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.indexOf("[") === -1) {
      email = email.trim();
      var link = makeElement("a", "contact-action", email);
      link.href = "mailto:" + email;
      container.replaceWith(link);
    } else {
      container.textContent = typeof email === "string" && email ? email : "Email unavailable";
    }
  }

  function renderRecords(selector, records, emptyMessage, type) {
    var container = document.querySelector(selector);
    if (!container) {
      return;
    }

    container.replaceChildren();
    if (!Array.isArray(records) || records.length === 0) {
      container.appendChild(makeEmptyState(emptyMessage));
      return;
    }

    records.forEach(function (record) {
      if (!record || typeof record !== "object") {
        return;
      }
      var article = makeElement("article", "record-item");
      var metaText = type === "project" ? record.status : [record.level, record.term].filter(Boolean).join(" · ");
      article.appendChild(makeElement("p", "record-meta", metaText || ""));
      var body = makeElement("div", "record-body");
      body.appendChild(makeElement("h3", "", record.title || "Untitled"));
      if (record.description) {
        body.appendChild(makeElement("p", "", record.description));
      }
      article.appendChild(body);
      container.appendChild(article);
    });
  }

  function sortedPublications(items) {
    return items.slice().sort(function (a, b) {
      var aYear = Number(a && a.year);
      var bYear = Number(b && b.year);
      aYear = Number.isFinite(aYear) ? aYear : -Infinity;
      bYear = Number.isFinite(bYear) ? bYear : -Infinity;
      var yearDifference = bYear - aYear;
      if (yearDifference !== 0) {
        return yearDifference;
      }
      return 0;
    });
  }

  function publicationDetails(publication) {
    var volumeIssue = "";
    if (publication.volume) {
      volumeIssue = String(publication.volume);
      if (publication.issue) {
        volumeIssue += "(" + publication.issue + ")";
      }
    } else if (publication.issue) {
      volumeIssue = "(" + publication.issue + ")";
    }

    return [publication.journal, volumeIssue, publication.pages].filter(Boolean).join(", ");
  }

  function doiUrl(doi) {
    if (typeof doi !== "string" || !doi.trim() || doi.indexOf("[") !== -1) {
      return "";
    }
    var cleanDoi = doi.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "");
    return /^10\.\d{4,9}\/\S+$/i.test(cleanDoi) ? "https://doi.org/" + cleanDoi : "";
  }

  function makePublicationItem(publication) {
    publication = publication && typeof publication === "object" ? publication : {};
    var article = makeElement("article", "publication-item");
    var normalizedYear = Number(publication.year);
    article.appendChild(makeElement("p", "publication-year", Number.isFinite(normalizedYear) ? String(publication.year) : "Year pending"));

    var citation = makeElement("div", "publication-citation");
    citation.appendChild(makeElement("p", "publication-authors", publication.authors || "Authors unavailable"));
    citation.appendChild(makeElement("h3", "publication-title", publication.title || "Untitled publication"));

    var details = publicationDetails(publication);
    if (details) {
      citation.appendChild(makeElement("p", "publication-journal", details));
    }
    article.appendChild(citation);

    var links = makeElement("div", "publication-links");
    if (isUsableUrl(publication.url)) {
      links.appendChild(makeExternalLink("View", publication.url));
    }
    var resolvedDoiUrl = doiUrl(publication.doi);
    if (resolvedDoiUrl && resolvedDoiUrl !== publication.url) {
      links.appendChild(makeExternalLink("DOI", resolvedDoiUrl));
    }
    if (links.childNodes.length > 0) {
      article.appendChild(links);
    }
    return article;
  }

  function renderPublicationList(container, items, emptyMessage) {
    if (!container) {
      return;
    }
    container.replaceChildren();
    if (items.length === 0) {
      container.appendChild(makeEmptyState(emptyMessage));
      return;
    }
    items.forEach(function (publication) {
      container.appendChild(makePublicationItem(publication));
    });
  }

  function renderSelectedPublications() {
    var selected = sortedPublications(publications.filter(function (publication) {
      return publication && publication.selected === true;
    }));
    renderPublicationList(
      document.querySelector("[data-selected-publications]"),
      selected,
      "Verified selected publications will appear here after they are added."
    );
  }

  function renderFilteredPublications() {
    var filtered = sortedPublications(publications.filter(function (publication) {
      return publication && (activePublicationFilter === "All" || publication.category === activePublicationFilter);
    }));
    var emptyMessage = publications.length === 0
      ? "No verified publications are currently listed."
      : "No publications match this category.";
    renderPublicationList(document.querySelector("[data-publications-list]"), filtered, emptyMessage);

    var status = document.querySelector("[data-publication-status]");
    if (status) {
      if (publications.length === 0) {
        status.textContent = "No verified publications have been added yet.";
      } else {
        status.textContent = filtered.length + " publication" + (filtered.length === 1 ? "" : "s") + " shown.";
      }
    }
  }

  function bindPublicationFilters() {
    selectAll("[data-publication-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        activePublicationFilter = button.getAttribute("data-publication-filter") || "All";
        selectAll("[data-publication-filter]").forEach(function (candidate) {
          candidate.setAttribute("aria-pressed", String(candidate === button));
        });
        renderFilteredPublications();
      });
    });
  }

  function bindNavigationState() {
    var links = selectAll('.site-nav a[href^="#"]');
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        links.forEach(function (candidate) {
          candidate.removeAttribute("aria-current");
        });
        link.setAttribute("aria-current", "location");
      });
    });
  }

  setTextFields();
  renderDomainCards();
  renderArchitecture();
  renderDomainDetails();
  renderProfileLinks();
  renderProfilePhoto();
  renderEmail();
  renderRecords("[data-projects-list]", data.projects, data.projectsEmptyMessage, "project");
  renderRecords("[data-teaching-list]", data.teaching, data.teachingEmptyMessage, "teaching");
  renderSelectedPublications();
  renderFilteredPublications();
  bindPublicationFilters();
  bindNavigationState();
})();
