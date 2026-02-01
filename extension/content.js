function getYouTubeTranscript() {
  const captions = document.querySelectorAll("ytd-transcript-segment-renderer");
  let text = "";
  captions.forEach(c => text += (c.innerText || "").trim() + " ");
  return text.trim();
}

function getPageText() {
  return document.body.innerText.slice(0, 10000);
}

// Inject floating logo
function injectLogo() {
  if (document.getElementById('fakealert-floating-button')) return;

  const btn = document.createElement('div');
  btn.id = 'fakealert-floating-button';
  btn.style.position = 'fixed';
  btn.style.bottom = '20px';
  btn.style.right = '20px';
  btn.style.width = '55px';
  btn.style.height = '55px';
  btn.style.backgroundColor = '#0f172a';
  btn.style.borderRadius = '50%';
  btn.style.cursor = 'pointer';
  btn.style.zIndex = '999999';
  btn.style.display = 'flex';
  btn.style.alignItems = 'center';
  btn.style.justifyContent = 'center';
  btn.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.4)';
  btn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  btn.style.border = '2px solid rgba(56, 189, 248, 0.2)';

  const img = document.createElement('img');
  img.src = chrome.runtime.getURL('icon.png');
  img.style.width = '32px';
  img.style.height = '32px';
  img.style.filter = 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.5))';
  btn.appendChild(img);

  btn.onmouseover = () => {
    btn.style.transform = 'scale(1.1) rotate(5deg)';
    btn.style.borderColor = 'rgba(56, 189, 248, 0.5)';
  };
  btn.onmouseout = () => {
    btn.style.transform = 'scale(1) rotate(0deg)';
    btn.style.borderColor = 'rgba(56, 189, 248, 0.2)';
  };

  btn.onclick = () => {
    showNotification("Verifying via Dashboard... Please wait.");
    setTimeout(() => {
      const dashboardUrl = `http://localhost:3001/?source=extension&url=${encodeURIComponent(window.location.href)}`;
      console.log('Redirecting to:', dashboardUrl);
      window.open(dashboardUrl, '_blank');
    }, 800);
  };

  document.body.appendChild(btn);
}

function showNotification(message) {
  let toast = document.getElementById('fakealert-toast');
  if (toast) toast.remove();

  toast = document.createElement('div');
  toast.id = 'fakealert-toast';
  toast.innerText = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '90px';
  toast.style.right = '20px';
  toast.style.backgroundColor = '#1e293b';
  toast.style.color = '#f8fafc';
  toast.style.padding = '12px 20px';
  toast.style.borderRadius = '12px';
  toast.style.zIndex = '1000000';
  toast.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  toast.style.fontSize = '14px';
  toast.style.fontWeight = '500';
  toast.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
  toast.style.border = '1px solid rgba(56, 189, 248, 0.2)';
  toast.style.animation = 'fakealert-slide-in 0.3s ease-out';

  if (!document.getElementById('fakealert-styles')) {
    const style = document.createElement('style');
    style.id = 'fakealert-styles';
    style.innerHTML = `
      @keyframes fakealert-slide-in {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
}

injectLogo();

// Listen for messages
chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.action === "EXTRACT_CONTENT") {
    let content = "";

    if (window.location.hostname.includes("youtube.com")) {
      content = getYouTubeTranscript() || getPageText();
    } else {
      content = getPageText();
    }

    sendResponse({ content });
  }
});
