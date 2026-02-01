chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "OPEN_SIDE_PANEL") {
        chrome.sidePanel.open({ tabId: sender.tab.id });
    }
});
