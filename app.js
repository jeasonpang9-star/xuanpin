(function () {
  "use strict";

  const config = window.XUANPIN_PUBLIC_CONFIG || {};
  const status = document.getElementById("status");
  const statusText = document.getElementById("status-text");
  const openPortal = document.getElementById("open-portal");
  const cancelRedirect = document.getElementById("cancel-redirect");
  const countdown = document.getElementById("countdown");

  let redirectTimer = null;
  let tickTimer = null;

  function setError(message) {
    status.className = "status error";
    statusText.textContent = message;
    openPortal.setAttribute("aria-disabled", "true");
    openPortal.removeAttribute("href");
    cancelRedirect.hidden = true;
    countdown.hidden = true;
  }

  function normalizeSuffix(value) {
    const suffix = String(value || "").trim().toLowerCase();
    if (!suffix) return "";
    return suffix.startsWith(".") ? suffix : "." + suffix;
  }

  function validPortalUrl(raw) {
    if (!raw || /YOUR-|EXAMPLE/i.test(raw)) return null;
    try {
      const url = new URL(raw);
      const suffixes = Array.isArray(config.allowedHostSuffixes)
        ? config.allowedHostSuffixes.map(normalizeSuffix).filter(Boolean)
        : [".ts.net"];
      const host = url.hostname.toLowerCase();
      const allowed = suffixes.some((suffix) => host.endsWith(suffix));
      if (url.protocol !== "https:" || !allowed || url.username || url.password) return null;
      url.hash = "";
      return url.href;
    } catch (error) {
      return null;
    }
  }

  function stopRedirect() {
    window.clearTimeout(redirectTimer);
    window.clearInterval(tickTimer);
    redirectTimer = null;
    tickTimer = null;
    cancelRedirect.hidden = true;
    countdown.textContent = "已取消自动跳转，可随时点击“打开系统”。";
  }

  const portalUrl = validPortalUrl(config.portalUrl);
  if (!portalUrl) {
    setError("入口尚未配置，请先在 config.js 中填写有效的 HTTPS Funnel 地址。");
    return;
  }

  status.className = "status ready";
  statusText.textContent = "安全入口已就绪";
  openPortal.href = portalUrl;
  openPortal.removeAttribute("aria-disabled");

  const requestedDelay = Number(config.autoRedirectSeconds);
  const delay = Number.isFinite(requestedDelay)
    ? Math.min(30, Math.max(0, Math.round(requestedDelay)))
    : 3;

  if (delay === 0 || new URLSearchParams(window.location.search).has("stay")) return;

  let seconds = delay;
  countdown.hidden = false;
  cancelRedirect.hidden = false;
  countdown.textContent = seconds + " 秒后自动打开系统…";

  tickTimer = window.setInterval(function () {
    seconds -= 1;
    if (seconds > 0) countdown.textContent = seconds + " 秒后自动打开系统…";
  }, 1000);

  redirectTimer = window.setTimeout(function () {
    window.clearInterval(tickTimer);
    window.location.replace(portalUrl);
  }, delay * 1000);

  cancelRedirect.addEventListener("click", stopRedirect);
}());
