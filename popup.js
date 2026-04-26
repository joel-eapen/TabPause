document.addEventListener('DOMContentLoaded', () => {
  const autoPauseToggle = document.getElementById('autoPauseToggle');
  const autoResumeToggle = document.getElementById('autoResumeToggle');

  // Load saved settings from chrome.storage.local, defaulting to true
  chrome.storage.local.get({
    enableAutoPause: true,
    enableAutoResume: true
  }, (result) => {
    autoPauseToggle.checked = result.enableAutoPause;
    autoResumeToggle.checked = result.enableAutoResume;
  });

  // Save settings when user toggles 'Auto Pause'
  autoPauseToggle.addEventListener('change', () => {
    chrome.storage.local.set({ enableAutoPause: autoPauseToggle.checked });
  });

  // Save settings when user toggles 'Auto Resume'
  autoResumeToggle.addEventListener('change', () => {
    chrome.storage.local.set({ enableAutoResume: autoResumeToggle.checked });
  });
});
