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

  function getDataValue(path) {
    if (typeof path !== "string" || !path) {
      return undefined;
    }
    return path.split(".").reduce(function (value, key) {
      return value && typeof value === "object" ? value[key] : undefined;
    }, data);
  }

  function textValue(path) {
    var value = getDataValue(path);
    return typeof value === "string" ? value : "";
  }

  function applyAppearance() {
    var palette = textValue("appearance.palette");
    if (["ocean", "indigo", "graphite"].indexOf(palette) === -1) {
      palette = "ocean";
    }
    document.documentElement.setAttribute("data-palette", palette);
    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--color-background").trim();
    }
  }

  function applySectionVisibility() {
    selectAll("[data-optional-section]").forEach(function (section) {
      var key = section.getAttribute("data-optional-section");
      section.hidden = !data.sectionVisibility || data.sectionVisibility[key] !== true;
    });
  }

  function setTextFields() {
    var professor = data.professor || {};
    var specialization = Array.isArray(data.specialization) ? data.specialization : [];
    var architecture = Array.isArray(data.researchArchitecture) ? data.researchArchitecture : [];
    var computedFields = {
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

    selectAll("[data-site-field]").forEach(function (element) {
      var key = element.getAttribute("data-site-field") || "";
      var value = Object.prototype.hasOwnProperty.call(computedFields, key)
        ? computedFields[key]
        : getDataValue(key);
      if (typeof value === "string" || typeof value === "number") {
        element.textContent = String(value);
      }
    });

    selectAll("[data-current-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });

    var wordmark = document.querySelector(".wordmark");
    if (wordmark && typeof data.labName === "string") {
      var homeSuffix = textValue("accessibility.homeLinkSuffix");
      wordmark.setAttribute("aria-label", [data.labName, homeSuffix].filter(Boolean).join(", "));
    }
  }

  function setPageMetadata() {
    if (textValue("page.title")) {
      document.title = textValue("page.title");
    }

    selectAll("[data-site-meta]").forEach(function (element) {
      var value = textValue(element.getAttribute("data-site-meta"));
      if (value) {
        element.setAttribute("content", value);
      } else {
        element.removeAttribute("content");
      }
    });
  }

  function setAccessibleLabels() {
    selectAll("[data-site-aria-label]").forEach(function (element) {
      var value = textValue(element.getAttribute("data-site-aria-label"));
      if (value) {
        element.setAttribute("aria-label", value);
      } else {
        element.removeAttribute("aria-label");
      }
    });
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

  function renderNavigation() {
    var container = document.querySelector("[data-navigation]");
    if (!container || !Array.isArray(data.navigation)) {
      return;
    }

    var fragment = document.createDocumentFragment();
    var itemCount = 0;
    data.navigation.forEach(function (item) {
      if (!item || typeof item.target !== "string" || typeof item.label !== "string") {
        return;
      }
      var target = item.target.trim();
      var label = item.label.trim();
      if (!/^[a-z][a-z0-9-]*$/i.test(target) || !label || !document.getElementById(target)) {
        return;
      }
      if (document.getElementById(target).closest("[hidden]")) {
        return;
      }
      var listItem = makeElement("li");
      var link = makeElement("a", "", label);
      link.href = "#" + target;
      listItem.appendChild(link);
      fragment.appendChild(listItem);
      itemCount += 1;
    });

    if (itemCount > 0) {
      container.replaceChildren(fragment);
    }
  }

  function renderDomainCards() {
    var container = document.querySelector("[data-domain-cards]");
    if (!container || !Array.isArray(data.researchDomains)) {
      return;
    }

    container.replaceChildren();
    data.researchDomains.forEach(function (domain, index) {
      if (!domain || typeof domain !== "object") {
        return;
      }
      var card = makeElement("article", "domain-card");
      var title = makeElement("h2");
      var link = makeElement("a", "", domain.name);
      link.href = "#domain-" + (index + 1);
      var arrow = makeElement("span", "", "↗");
      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      title.appendChild(link);
      card.appendChild(title);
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

  function renderHeroInterests() {
    var container = document.querySelector("[data-hero-interests]");
    if (!container || !Array.isArray(data.researchArchitecture)) {
      return;
    }
    container.replaceChildren();
    data.researchArchitecture.forEach(function (stage) {
      if (!stage || typeof stage !== "object") {
        return;
      }
      var item = makeElement("li");
      item.appendChild(makeElement("span", "interest-name", stage.name));
      if (stage.question) {
        item.appendChild(makeElement("span", "interest-question", stage.question));
      }
      container.appendChild(item);
    });
  }

  function renderSpecializations() {
    var container = document.querySelector("[data-specializations]");
    if (!container || !Array.isArray(data.specialization)) {
      return;
    }
    container.replaceChildren();
    data.specialization.forEach(function (specialization) {
      if (typeof specialization === "string" && specialization.trim()) {
        container.appendChild(makeElement("p", "", specialization));
      }
    });
  }

  function renderDomainDetails() {
    var container = document.querySelector("[data-domain-details]");
    if (!container || !Array.isArray(data.researchDomains)) {
      return;
    }

    container.replaceChildren();
    data.researchDomains.forEach(function (domain, index) {
      if (!domain || typeof domain !== "object") {
        return;
      }
      var article = makeElement("article", "domain-detail");
      article.id = "domain-" + (index + 1);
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
      if (typeof profile.label === "string" && profile.label.trim() && isUsableUrl(profile.url)) {
        container.appendChild(makeExternalLink(profile.label, profile.url));
      }
    });

    if (data.cv && !data.cv.placeholder && typeof data.cv.label === "string" && data.cv.label.trim() && isUsableRelativePath(data.cv.url)) {
      var cvLink = makeElement("a", "", data.cv.label.trim());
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

  function renderLabCat() {
    var container = document.querySelector("[data-lab-cat]");
    var cat = data.appearance && data.appearance.cat;
    if (!container || !cat || cat.show !== true || !isUsableRelativePath(cat.src)) {
      return;
    }
    var image = makeElement("img", "lab-cat-image");
    image.alt = ""; // Decorative artwork, not a researcher or a factual photograph.
    image.width = 600;
    image.height = 400;
    image.decoding = "async";
    image.addEventListener("error", function () {
      container.hidden = true;
      container.replaceChildren();
    });
    image.src = cat.src.trim();
    container.replaceChildren(image);
    container.hidden = false;
  }

  function initializeMotion() {
    var root = document.documentElement;
    var button = document.querySelector("[data-motion-toggle]");
    var label = document.querySelector("[data-motion-label]");
    var symbol = button && button.querySelector(".motion-symbol");
    var enabled = data.appearance && data.appearance.motionEnabled === true;
    var preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    var paused = false;
    var storageKey = "mil-motion-paused";
    var revealObserver;
    var revealTargets = selectAll(".section-heading, .architecture-grid, .research-question, .domain-detail-grid, .about-copy, .contact-grid");

    // This preference is local to this visitor's browser. Storage may be blocked.
    try { paused = window.localStorage.getItem(storageKey) === "true"; } catch (error) { /* Remains usable without storage. */ }

    function stopReveals() {
      if (revealObserver) { revealObserver.disconnect(); }
      revealTargets.forEach(function (element) { element.classList.remove("is-revealing"); });
    }

    function startReveals() {
      if (!("IntersectionObserver" in window)) { return; }
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          entry.target.classList.add("is-revealing");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: "0px 0px -28px 0px" });
      revealTargets.forEach(function (element) {
        if (!element.closest("[hidden]") && !element.hasAttribute("data-revealed")) {
          revealObserver.observe(element);
        }
      });
    }

    revealTargets.forEach(function (element) {
      element.addEventListener("animationend", function (event) {
        if (event.target === element && event.animationName === "settle-in") {
          element.setAttribute("data-revealed", "true");
          element.classList.remove("is-revealing");
        }
      });
    });

    function updateMotion() {
      var state = !enabled ? "off" : preference.matches ? "reduced" : paused ? "paused" : "running";
      root.setAttribute("data-motion", state);
      window.dispatchEvent(new Event("mil-motion-change"));
      stopReveals();
      if (state === "running") { startReveals(); }
      if (!button || !label) { return; }
      button.hidden = !enabled;
      button.disabled = preference.matches;
      label.textContent = textValue(state === "reduced" ? "appearance.motionReducedLabel" : state === "running" ? "appearance.motionPauseLabel" : "appearance.motionResumeLabel");
      if (symbol) { symbol.textContent = state === "running" ? "Ⅱ" : state === "reduced" ? "—" : "▷"; }
    }

    if (button) {
      button.addEventListener("click", function () {
        paused = !paused;
        try { window.localStorage.setItem(storageKey, String(paused)); } catch (error) { /* A session-only choice is sufficient. */ }
        updateMotion();
      });
    }
    if (preference.addEventListener) { preference.addEventListener("change", updateMotion); }
    else if (preference.addListener) { preference.addListener(updateMotion); }

    if ("IntersectionObserver" in window) {
      var hero = document.querySelector(".hero");
      if (hero) {
        new IntersectionObserver(function (entries) {
          root.setAttribute("data-hero-in-view", String(entries[0].isIntersecting));
        }).observe(hero);
      }
      var cat = document.querySelector("[data-lab-cat]");
      if (cat) {
        new IntersectionObserver(function (entries) {
          root.setAttribute("data-cat-in-view", String(entries[0].isIntersecting));
        }).observe(cat);
      }
    }
    document.addEventListener("visibilitychange", function () {
      root.setAttribute("data-page-active", String(!document.hidden));
    });
    root.setAttribute("data-page-active", String(!document.hidden));
    updateMotion();
  }

  function renderHeroArtwork() {
    var holder = document.querySelector("[data-hero-art]");
    var art = data.appearance && data.appearance.heroArtwork;
    if (!holder || !art || art.show !== true || !isUsableRelativePath(art.src)) { return; }
    var image = makeElement("img");
    image.alt = "";
    image.width = 1536;
    image.height = 1024;
    image.decoding = "async";
    image.addEventListener("error", function () { holder.hidden = true; holder.replaceChildren(); });
    image.src = art.src;
    holder.appendChild(image);
    holder.hidden = false;
  }

  function keepHeaderAccessible() {
    var header = document.querySelector(".site-header");
    if (!header) { return; }
    function updateOffset() {
      var height = header.getBoundingClientRect().height;
      // Large text must not leave an oversized sticky header covering the page.
      var tall = height > window.innerHeight * .3;
      header.classList.toggle("is-tall", tall);
      document.documentElement.style.setProperty("--header-offset", tall ? "1rem" : Math.ceil(height + 16) + "px");
    }
    if ("ResizeObserver" in window) { new ResizeObserver(updateOffset).observe(header); }
    window.addEventListener("resize", updateOffset);
    updateOffset();
  }

  function initializeHeroResponse() {
    var hero = document.querySelector(".hero");
    var art = document.querySelector("[data-hero-art]");
    if (!hero || !art || art.hidden) { return; }
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    var pointerX = 0;
    var pointerY = 0;
    var frame = 0;
    function update() {
      frame = 0;
      var active = document.documentElement.getAttribute("data-motion") === "running" && !document.hidden;
      var bounds = hero.getBoundingClientRect();
      var visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      var scrollShift = active && visible ? Math.min(24, Math.max(0, -bounds.top) * .045) : 0;
      art.style.setProperty("--art-x", active && visible ? pointerX + "px" : "0px");
      art.style.setProperty("--art-y", active && visible ? (pointerY + scrollShift) + "px" : "0px");
    }
    function schedule() { if (!frame) { frame = window.requestAnimationFrame(update); } }
    hero.addEventListener("pointermove", function (event) {
      if (!finePointer.matches || !data.appearance || data.appearance.pointerMotion !== true) { return; }
      var bounds = hero.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left - bounds.width / 2) / bounds.width * 24;
      pointerY = (event.clientY - bounds.top - bounds.height / 2) / bounds.height * 16;
      schedule();
    });
    hero.addEventListener("pointerleave", function () { pointerX = 0; pointerY = 0; schedule(); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("mil-motion-change", schedule);
    document.addEventListener("visibilitychange", schedule);
    schedule();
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
      container.replaceWith(makeElement("span", "contact-action", textValue("interfaceText.emailUnavailable")));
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
      body.appendChild(makeElement("h3", "", record.title || textValue("interfaceText.recordTitleUnavailable")));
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
    article.appendChild(makeElement("p", "publication-year", Number.isFinite(normalizedYear) ? String(publication.year) : textValue("publicationUi.yearUnavailable")));

    var citation = makeElement("div", "publication-citation");
    citation.appendChild(makeElement("p", "publication-authors", publication.authors || textValue("publicationUi.authorsUnavailable")));
    citation.appendChild(makeElement("h3", "publication-title", publication.title || textValue("publicationUi.titleUnavailable")));

    var details = publicationDetails(publication);
    if (details) {
      citation.appendChild(makeElement("p", "publication-journal", details));
    }
    article.appendChild(citation);

    var links = makeElement("div", "publication-links");
    if (isUsableUrl(publication.url)) {
      links.appendChild(makeExternalLink(textValue("publicationUi.viewLinkLabel"), publication.url));
    }
    var resolvedDoiUrl = doiUrl(publication.doi);
    if (resolvedDoiUrl && resolvedDoiUrl !== publication.url) {
      links.appendChild(makeExternalLink(textValue("publicationUi.doiLinkLabel"), resolvedDoiUrl));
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
      textValue("publicationUi.selectedEmptyMessage")
    );
  }

  function configuredPublicationFilters() {
    return data.publicationUi && Array.isArray(data.publicationUi.filters)
      ? data.publicationUi.filters.filter(function (filter) {
        return filter && typeof filter.value === "string" && filter.value.trim() && typeof filter.label === "string" && filter.label.trim();
      })
      : [];
  }

  function publicationFilterShowsAll(value) {
    return value === "All" || configuredPublicationFilters().some(function (filter) {
      return filter.value.trim() === value && filter.showsAll === true;
    });
  }

  function renderPublicationFilters() {
    var container = document.querySelector("[data-publication-filters]");
    var filters = configuredPublicationFilters();
    if (!container || filters.length === 0) {
      return;
    }

    var defaultFilter = filters.filter(function (filter) {
      return filter.showsAll === true;
    })[0] || filters[0];
    activePublicationFilter = defaultFilter.value.trim();

    var fragment = document.createDocumentFragment();
    filters.forEach(function (filter) {
      var value = filter.value.trim();
      var button = makeElement("button", "", filter.label.trim());
      button.type = "button";
      button.setAttribute("data-publication-filter", value);
      button.setAttribute("aria-pressed", String(value === activePublicationFilter));
      fragment.appendChild(button);
    });
    container.replaceChildren(fragment);
  }

  function fillCountTemplate(template, count) {
    return typeof template === "string" ? template.replace(/\{count\}/g, String(count)) : "";
  }

  function renderFilteredPublications() {
    var filtered = sortedPublications(publications.filter(function (publication) {
      return publication && (publicationFilterShowsAll(activePublicationFilter) || publication.category === activePublicationFilter);
    }));
    var emptyMessage = publications.length === 0
      ? textValue("publicationUi.noPublicationsMessage")
      : textValue("publicationUi.noFilterResultsMessage");
    renderPublicationList(document.querySelector("[data-publications-list]"), filtered, emptyMessage);

    var status = document.querySelector("[data-publication-status]");
    if (status) {
      if (publications.length === 0) {
        status.textContent = textValue("publicationUi.noPublicationsStatus");
      } else {
        status.textContent = fillCountTemplate(
          filtered.length === 1
            ? textValue("publicationUi.onePublicationStatus")
            : textValue("publicationUi.manyPublicationsStatus"),
          filtered.length
        );
      }
    }
  }

  function bindPublicationFilters() {
    selectAll("[data-publication-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        activePublicationFilter = button.getAttribute("data-publication-filter") || activePublicationFilter;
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

  applyAppearance();
  applySectionVisibility();
  setPageMetadata();
  setTextFields();
  setAccessibleLabels();
  renderNavigation();
  renderSpecializations();
  renderHeroInterests();
  renderDomainCards();
  renderArchitecture();
  renderDomainDetails();
  renderProfileLinks();
  renderProfilePhoto();
  renderLabCat();
  renderHeroArtwork();
  renderEmail();
  renderRecords("[data-projects-list]", data.projects, data.projectsEmptyMessage, "project");
  renderRecords("[data-teaching-list]", data.teaching, data.teachingEmptyMessage, "teaching");
  renderSelectedPublications();
  renderPublicationFilters();
  renderFilteredPublications();
  bindPublicationFilters();
  bindNavigationState();
  initializeMotion();
  initializeHeroResponse();
  keepHeaderAccessible();
})();
