chrome.runtime.onInstalled.addListener(() => {
  console.log('TabPause extension installed.');
});

let previousTabId = null;

// Listen for users switching between tabs
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  // If there was a previously active tab, tell it to pause
  if (previousTabId && previousTabId !== activeInfo.tabId) {
    chrome.tabs.sendMessage(previousTabId, { action: 'pause-video' }).catch(() => {
        // Ignore errors if the tab is closed or doesn't have the content script
    });
  }
  
  previousTabId = activeInfo.tabId;
  
  // Tell the newly active tab to resume
  chrome.tabs.sendMessage(activeInfo.tabId, { action: 'resume-video' }).catch(() => {
        // Ignore errors if it's not a YouTube tab
  });
});

// Listen for users switching between windows or leaving chrome entirely
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    // All Chrome windows lost focus. Pause the active tab in all open windows
    chrome.tabs.query({ active: true }, (tabs) => {
      for (const tab of tabs) {
        chrome.tabs.sendMessage(tab.id, { action: 'pause-video' }).catch(() => {});
      }
    });
  } else {
    // A Chrome window gained focus. Tell its active tab to resume
    chrome.tabs.query({ active: true, windowId: windowId }, (tabs) => {
      if (tabs.length > 0) {
        const activeTab = tabs[0];
        previousTabId = activeTab.id;
        chrome.tabs.sendMessage(activeTab.id, { action: 'resume-video' }).catch(() => {});
      }
    });
  }
});
