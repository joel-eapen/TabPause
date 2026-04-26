console.log('TabPause content script loaded on YouTube.');

let extensionPaused = false;
let enableAutoPause = true;
let enableAutoResume = true;

// Initialize settings from storage
chrome.storage.local.get({
  enableAutoPause: true,
  enableAutoResume: true
}, (result) => {
  enableAutoPause = result.enableAutoPause;
  enableAutoResume = result.enableAutoResume;
});

// Listen for storage changes from the popup
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local') {
    if (changes.enableAutoPause) {
      enableAutoPause = changes.enableAutoPause.newValue;
      console.log('TabPause: enableAutoPause updated to', enableAutoPause);
    }
    if (changes.enableAutoResume) {
      enableAutoResume = changes.enableAutoResume.newValue;
      console.log('TabPause: enableAutoResume updated to', enableAutoResume);
    }
  }
});

function getVideo() {
  return document.querySelector("video");
}

function pauseVideo() {
  if (!enableAutoPause) {
    console.log('TabPause: Auto-pause is disabled in settings.');
    return;
  }
  const video = getVideo();
  if (video && !video.paused) {
    console.log('TabPause: Auto-pausing video.');
    video.pause();
    extensionPaused = true;
  } else {
    console.log('TabPause: Video not found or already paused manually.');
  }
}

function resumeVideo() {
  if (!enableAutoResume) {
    console.log('TabPause: Auto-resume is disabled in settings.');
    return;
  }
  const video = getVideo();
  if (video && extensionPaused) {
    console.log('TabPause: Auto-resuming video.');
    video.play();
    extensionPaused = false;
  } else {
    console.log('TabPause: Did not resume (either not found, or user manually paused it).');
  }
}

// Listen for tab switching (handles both leaving and returning to the tab)
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    console.log('TabPause: Tab visibility hidden (switched tabs or minimized).');
    pauseVideo();
  } else {
    console.log('TabPause: Tab visibility restored (switched back to tab).');
    resumeVideo();
  }
});

// Listen for the general window losing focus (clicking outside the browser)
window.addEventListener("blur", () => {
  console.log('TabPause: Window lost focus (clicked outside browser).');
  pauseVideo();
});

// Listen for the general window regaining focus
window.addEventListener("focus", () => {
  console.log('TabPause: Window regained focus.');
  resumeVideo();
});

// Listen for messages from background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'pause-video') {
    console.log('TabPause: Received pause message from background.');
    pauseVideo();
  } else if (request.action === 'resume-video') {
    console.log('TabPause: Received resume message from background.');
    resumeVideo();
  }
});
