// Runs only when you click the extension, and only on the tab you are looking at.
async function run(tab) {
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['core.js', 'panel.js'] });
    chrome.action.setBadgeText({ tabId: tab.id, text: '' });
  } catch (e) {
    chrome.action.setBadgeText({ tabId: tab.id, text: '!' });
    chrome.action.setTitle({ tabId: tab.id, title: 'This page cannot be scanned. Browser pages and the extension store are blocked.' });
  }
}
chrome.action.onClicked.addListener(run);
