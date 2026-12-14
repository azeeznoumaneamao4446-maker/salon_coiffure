(function () {
  "use strict";

  let activeToast;
  let dismissTimer;
  let removalTimer;
  let audioContext;

  function playSuccessSound() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;

    try {
      audioContext = audioContext || new AudioContextConstructor();
      const startAt = audioContext.currentTime;
      [[660, 0, 0.14], [880, 0.16, 0.18]].forEach(([frequency, offset, duration]) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const noteStart = startAt + offset;
        const noteEnd = noteStart + duration;

        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.08, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteEnd);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteEnd);
      });

      if (audioContext.state === "suspended") {
        audioContext.resume().catch((error) => {
          console.error("Impossible de jouer le son de confirmation.", error);
        });
      }
    } catch (error) {
      console.error("Impossible de jouer le son de confirmation.", error);
    }
  }

  function createToastElement(titre, message) {
    const toast = document.createElement("section");
    toast.className = "toast-succes";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");

    const icon = document.createElement("span");
    icon.className = "toast-succes__icon";
    icon.setAttribute("aria-hidden", "true");
    const check = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    check.setAttribute("viewBox", "0 0 24 24");
    const checkPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    checkPath.setAttribute("d", "m5 12 4 4L19 6");
    checkPath.setAttribute("class", "toast-succes__check");
    check.append(checkPath);
    icon.append(check);

    const content = document.createElement("span");
    content.className = "toast-succes__content";
    const heading = document.createElement("strong");
    heading.className = "toast-succes__title";
    heading.textContent = String(titre);
    const description = document.createElement("span");
    description.className = "toast-succes__message";
    description.textContent = String(message);
    content.append(heading, description);

    const timer = document.createElement("span");
    timer.className = "toast-succes__timer";
    timer.setAttribute("aria-hidden", "true");
    toast.append(icon, content, timer);
    return toast;
  }

  window.afficherSucces = function (titre, message) {
    if (activeToast) activeToast.remove();
    window.clearTimeout(dismissTimer);
    window.clearTimeout(removalTimer);

    const toast = createToastElement(titre, message);
    document.body.append(toast);
    activeToast = toast;
    playSuccessSound();

    window.requestAnimationFrame(() => {
      toast.classList.add("is-visible");
      dismissTimer = window.setTimeout(() => {
        toast.classList.remove("is-visible");
        toast.classList.add("is-leaving");
        removalTimer = window.setTimeout(() => {
          toast.remove();
          if (activeToast === toast) activeToast = null;
        }, 350);
      }, 3000);
    });
  };
})();
