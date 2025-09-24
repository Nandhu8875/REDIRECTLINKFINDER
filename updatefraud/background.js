const PASSWORD = "1234"; // Set your password

const suspiciousKeywords = [
  "login", "verify", "update", "auth", "gift", "win", "recharge", "signin", "bank",
  "adult", "sex", "porn", "xxx", "18+", "nude",
  "rummy", "gambling", "betting", "casino",
  "mutualfund", "mfscam", "investment-scam"
];

const blacklistedLinks = [
  "phishing-example.com",
  "fake-bank-login.com",
  "malware-downloads.net",
  "rummygame.com",
  "onlinerummyplay.net",
  "mutualfund-offer.net",
  "fakeinvestmentplans.com"
];

function createBlockingRules() {
  const rules = [];

  [...blacklistedLinks, ...suspiciousKeywords].forEach((term, index) => {
    rules.push({
      id: index + 1,
      priority: 1,
      action: { 
        type: "redirect", 
        redirect: { extensionPath: `/blocked.html?reason=${encodeURIComponent(term)}` }
      },
      condition: { urlFilter: term, resourceTypes: ["main_frame"] }
    });
  });

  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: rules.map(rule => rule.id),
    addRules: rules
  }, () => {
    if (chrome.runtime.lastError) {
      console.error("Error updating rules:", chrome.runtime.lastError);
    } else {
      console.log("Blocking rules updated.");
    }
  });
}

chrome.runtime.onInstalled.addListener(() => {
  createBlockingRules();
});

// Listen for password check
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "checkPassword") {
    const success = request.password === PASSWORD;
    sendResponse({ success });
    return true; // required in MV3
  }
});
