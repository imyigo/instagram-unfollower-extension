const INSTAGRAM_URL = "https://www.instagram.com/";

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id || !tab.url?.startsWith(INSTAGRAM_URL)) {
    await chrome.tabs.create({ url: INSTAGRAM_URL });
    return;
  }
  const target = { tabId: tab.id };
  // Panel already on the page: just bring it back instead of restarting a running scan.
  const [probe] = await chrome.scripting.executeScript({
    target,
    world: "MAIN",
    func: () => {
      if (typeof window.__iuShow !== "function") return false;
      window.__iuShow();
      return true;
    }
  });
  if (probe?.result) return;
  await chrome.scripting.executeScript({ target, world: "MAIN", files: ["iu.js"] });
});
