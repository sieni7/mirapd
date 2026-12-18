(() => {
  const target = new Date("2027-01-01T00:00:00+00:00").getTime();
  const periodStart = new Date("2026-01-01T00:00:00+00:00").getTime();
  const fields = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  const label = document.getElementById("countdown-label");
  const countdown = document.getElementById("countdown");
  const progressTrack = document.getElementById("progress-track");
  const progressFill = document.getElementById("progress-fill");
  const progressValue = document.getElementById("progress-value");
  let timerId = null;
  let celebrationShown = false;
  const pad = value => String(value).padStart(2, "0");

  const communityPanel = document.getElementById("community");
  const communityTitle = document.getElementById("community-title");
  const communityDescription = document.getElementById("community-description");
  const whatsappLink = document.getElementById("whatsapp-contact");
  const visionArtwork = document.querySelector('.vision-artwork');
  const visionFallback = document.querySelector('.vision-fallback');
  if (visionArtwork && visionFallback) {
    const showVisionFallback = () => {
      visionArtwork.hidden = true;
      visionFallback.hidden = false;
    };

    visionArtwork.addEventListener('error', showVisionFallback, { once: true });

    // L'image peut avoir échoué avant l'installation du gestionnaire d'événement.
    if (visionArtwork.complete && visionArtwork.naturalWidth === 0) {
      showVisionFallback();
    }
  }

  const config = window.MIRAPD_CONFIG || {};
  const demoNumber = config.whatsappNumber || "";
  const officialNumber = config.officialWhatsappNumber || "";
  const demoContactEnabled = config.demoContactEnabled === true;
  const officialContactValidated = config.officialContactValidated === true;
  const hasDistinctOfficialNumber = Boolean(officialNumber) && officialNumber !== demoNumber;

  // Recalcule et applique la destination à chaque état temporel, y compris au tick d'échéance.
  function renderContact(isPostExpiry) {
    const contactNumber = isPostExpiry
      ? (officialContactValidated && hasDistinctOfficialNumber ? officialNumber : "")
      : (demoContactEnabled ? demoNumber : "");

    communityPanel.hidden = true;
    whatsappLink.removeAttribute("href");

    if (!/^\d{8,15}$/.test(contactNumber)) return;

    const message = encodeURIComponent("Bonjour, je souhaite en savoir plus sur la vision MIRAPD 2027.");
    whatsappLink.href = `https://wa.me/${contactNumber}?text=${message}`;

    if (isPostExpiry) {
      communityTitle.textContent = "Restons en contact";
      communityDescription.textContent = "Une question sur la vision MIRAPD ? Contactez notre canal officiel.";
      whatsappLink.textContent = "Contacter MIRAPD sur WhatsApp";
    } else {
      communityTitle.textContent = "Contact WhatsApp — démonstration temporaire";
      communityDescription.textContent = "Ce numéro est utilisé uniquement pour cette démonstration et ne constitue pas un contact institutionnel permanent.";
      whatsappLink.textContent = "Contacter le numéro de démonstration";
    }
    communityPanel.hidden = false;
  }

  function updateAnnualProgress(now) {
    const elapsed = Math.min(Math.max(now - periodStart, 0), target - periodStart);
    const percentage = now >= target
      ? 100
      : Math.min(99, Math.floor((elapsed / (target - periodStart)) * 100));
    progressFill.style.width = `${percentage}%`;
    progressValue.textContent = `${percentage} %`;
    progressTrack.setAttribute("aria-valuenow", String(percentage));
  }

  function showCelebration() {
    if (celebrationShown) return;
    celebrationShown = true;
    countdown.hidden = true;
    label.textContent = "BIENVENUE EN 2027";
    label.classList.add("celebration");
    const message = document.createElement("p");
    message.className = "new-year-message";
    message.setAttribute("role", "status");
    message.textContent = "Bonne année ! Que 2027 soit une année de résultats hors normes.";
    countdown.insertAdjacentElement("afterend", message);
    if (timerId !== null) window.clearInterval(timerId);
  }

  function updateCountdown() {
    const now = Date.now();
    const remaining = target - now;
    renderContact(remaining <= 0);
    updateAnnualProgress(now);

    if (remaining <= 0) {
      showCelebration();
      return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    fields.days.textContent = String(days);
    fields.hours.textContent = pad(hours);
    fields.minutes.textContent = pad(minutes);
    fields.seconds.textContent = pad(seconds);
  }

  const scriptureText = document.querySelector(".scripture").textContent.trim();
  const scriptureReference = document.querySelector(".reference").textContent.trim();
  const scriptureToShare = `${scriptureText} — ${scriptureReference}`;
  const scriptureStatus = document.getElementById("scripture-status");

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return;
      } catch {
        // Continue with the legacy fallback if permission is denied or the API fails.
      }
    }

    const temporary = document.createElement("textarea");
    temporary.value = value;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "absolute";
    temporary.style.left = "-9999px";
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    if (!copied) throw new Error("Clipboard unavailable");
  }

  document.getElementById("copy-scripture").addEventListener("click", async () => {
    try {
      await copyText(scriptureToShare);
      scriptureStatus.textContent = "Verset et référence copiés.";
    } catch {
      scriptureStatus.textContent = "La copie a échoué. Sélectionnez le verset pour le copier manuellement.";
    }
  });

  document.getElementById("share-scripture").addEventListener("click", async () => {
    scriptureStatus.textContent = "";
    if (navigator.share) {
      try {
        await navigator.share({ title: "Genèse 2:2 — MIRAPD", text: scriptureToShare });
        scriptureStatus.textContent = "Partage lancé.";
      } catch (error) {
        if (error.name === "AbortError") return;
        try {
          await copyText(scriptureToShare);
          scriptureStatus.textContent = "Le partage a échoué : verset et référence copiés à la place.";
        } catch {
          scriptureStatus.textContent = "Le partage et la copie ne sont pas disponibles sur cet appareil.";
        }
      }
      return;
    }

    try {
      await copyText(scriptureToShare);
      scriptureStatus.textContent = "Partage non disponible : verset et référence copiés.";
    } catch {
      scriptureStatus.textContent = "Le partage et la copie ne sont pas disponibles sur cet appareil.";
    }
  });

  const configuredSiteUrl = config.siteUrl || "";
  const pageSharing = document.getElementById("page-sharing");
  const shareStatus = document.getElementById("share-status");
  const pageUrl = /^https?:$/.test(window.location.protocol) &&
    /^https?:\/\/[^/]+/.test(configuredSiteUrl)
    ? configuredSiteUrl
    : "";

  if (pageUrl) {
    pageSharing.hidden = false;
    document.getElementById("share-whatsapp").href =
      `https://wa.me/?text=${encodeURIComponent("Découvre la vision MIRAPD pour 2027 : " + pageUrl)}`;
    document.getElementById("share-page").addEventListener("click", async () => {
      shareStatus.textContent = "";
      if (navigator.share) {
        try {
          await navigator.share({
            title: "MIRAPD | 2027, l'année des résultats hors normes",
            text: "Réveiller pour mieux servir en Jésus-Christ.",
            url: pageUrl
          });
          shareStatus.textContent = "Partage lancé.";
        } catch (error) {
          if (error.name === "AbortError") return;
          try {
            await copyText(pageUrl);
            shareStatus.textContent = "Le partage a échoué : lien de la page copié à la place.";
          } catch {
            shareStatus.textContent = "Le partage et la copie du lien ont échoué.";
          }
        }
      } else {
        try {
          await copyText(pageUrl);
          shareStatus.textContent = "Lien de la page copié.";
        } catch {
          shareStatus.textContent = "Impossible de copier le lien sur cet appareil.";
        }
      }
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  updateCountdown();
  if (!celebrationShown) timerId = window.setInterval(updateCountdown, 1000);
})();
