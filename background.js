chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    try {
      const url = new URL(tab.url);
      const domain = url.hostname;

      if (domain.includes('login') || url.protocol !== 'https:') {
        chrome.scripting.executeScript({
          target: { tabId: tabId },
          func: () => alert('⚠️ Potential phishing site detected!')
        });
      }
    } catch {}
  }
});

