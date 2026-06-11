const brainrotLinks = [
  "facebook.com/reels/",
  "instagram.com/reel",
  "youtube.com/shorts",
]

async function URLChecker(url, tabId) {
  const isBlocked = brainrotLinks.some(pattern => url.includes(pattern));

  if (isBlocked){
    try {
      const urlObj = new URL(url);
      const homepage = `${urlObj.protocol}//${urlObj.hostname}`;
      console.log("Blocked! Redirecting to", homepage);
      chrome.tabs.update(tabId, {url: homepage});
    } catch (error) {
      console.error("Invalid URL:", error);
    }
  } 
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url) {
    URLChecker(changeInfo.url, tabId);
  }
});