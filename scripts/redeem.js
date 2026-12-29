(() => {
  const appRoot = document.getElementById("redeem-app");
  if (!appRoot) return;

  const API_BASE = (
    appRoot.dataset.apiBase || "https://fleetmarks-sync.jamekuo.workers.dev"
  ).replace(/\/+$/, "");

  const emailForm = document.getElementById("redeem-email-form");
  const otpForm = document.getElementById("redeem-otp-form");
  const codeForm = document.getElementById("redeem-code-form");

  const emailInput = document.getElementById("redeem-email");
  const otpInput = document.getElementById("redeem-otp");
  const codeInput = document.getElementById("redeem-code");

  const sendBtn = document.getElementById("redeem-send-btn");
  const verifyBtn = document.getElementById("redeem-verify-btn");
  const submitBtn = document.getElementById("redeem-submit-btn");
  const switchBtn = document.getElementById("redeem-switch-btn");

  const authStep = document.getElementById("redeem-auth-step");
  const codeStep = document.getElementById("redeem-code-step");
  const accountBar = document.getElementById("redeem-account-bar");
  const accountEmailEl = document.getElementById("redeem-account-email");
  const accountPlanEl = document.getElementById("redeem-account-plan");
  const statusEl = document.getElementById("redeem-status");
  const stepIndicator1 = document.getElementById("step-indicator-1");
  const stepIndicator2 = document.getElementById("step-indicator-2");

  let token = null;
  let currentUser = null;
  let lastStatusState = null; // { kind: 'success'|'error', key?: string, vars?: Record<string,string>, raw?: string }

  function getLang() {
    const lang = (document.documentElement.lang || "en").toLowerCase();
    if (lang.startsWith("zh")) return "zh";
    if (lang.startsWith("ja")) return "ja";
    return "en";
  }

  function t(key, vars) {
    const translations = window.FLEETMARKS_I18N || {};
    const lang = getLang();
    const dict = translations[lang] || translations.en || {};
    let value = dict[key] ?? (translations.en && translations.en[key]) ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        value = value.replace(`{${k}}`, v);
      }
    }
    return value;
  }

  // Keep aria-invalid and aria-describedby synchronized with post-interaction validation
  const flaggedFields = new WeakSet();

  function linkFieldError(input, shown) {
    const errorId = input.dataset.error;
    if (!errorId) return;
    const ids = (input.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) input.setAttribute("aria-describedby", ids.join(" "));
    else input.removeAttribute("aria-describedby");
  }

  function syncFieldValidity(input, forceShow) {
    if (!input || !input.checkValidity) return;
    const invalid = forceShow
      ? !input.validity.valid
      : input.matches(":user-invalid") || input.classList.contains("is-user-invalid");

    if (invalid) {
      input.classList.add("is-user-invalid");
      input.setAttribute("aria-invalid", "true");
      linkFieldError(input, true);
      flaggedFields.add(input);
    } else if (flaggedFields.has(input) || input.getAttribute("aria-invalid") !== "true") {
      input.classList.remove("is-user-invalid");
      input.setAttribute("aria-invalid", "false");
      linkFieldError(input, false);
      flaggedFields.delete(input);
    }
  }

  function validateForm(form) {
    const fields = Array.from(form.querySelectorAll("input"));
    let firstInvalid = null;
    for (const field of fields) {
      field.value = field.value.trim();
      const valid = field.checkValidity();
      syncFieldValidity(field, !valid);
      if (!valid && !firstInvalid) {
        firstInvalid = field;
      }
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  [emailInput, otpInput, codeInput].forEach((input) => {
    if (!input) return;
    input.setAttribute("aria-invalid", "false");
    input.addEventListener("blur", () => {
      if (input.value.trim().length > 0) {
        syncFieldValidity(input, !input.validity.valid);
      }
    });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true" && input.validity.valid) {
        syncFieldValidity(input, false);
      }
    });
  });

  function showStatus(state) {
    lastStatusState = state;
    if (!state) {
      statusEl.hidden = true;
      statusEl.textContent = "";
      statusEl.className = "redeem-status";
      return;
    }
    const text = state.key ? t(state.key, state.vars) : state.raw || "";
    const prefix = state.kind === "error" ? `${t("redeem.errorLabel")}: ` : "";
    statusEl.textContent = state.raw && state.kind === "error" ? `${prefix}${text}` : text;
    statusEl.className = `redeem-status ${state.kind === "error" ? "is-error" : "is-success"}`;
    statusEl.hidden = false;
  }

  function renderAccountState() {
    const signedIn = Boolean(token && currentUser);

    authStep.hidden = signedIn;
    codeStep.hidden = !signedIn;
    accountBar.hidden = !signedIn;

    stepIndicator1.classList.toggle("is-active", !signedIn);
    stepIndicator1.classList.toggle("is-done", signedIn);
    if (!signedIn) {
      stepIndicator1.setAttribute("aria-current", "step");
      stepIndicator2.removeAttribute("aria-current");
    } else {
      stepIndicator1.removeAttribute("aria-current");
      stepIndicator2.setAttribute("aria-current", "step");
    }
    stepIndicator2.classList.toggle("is-active", signedIn);

    if (!signedIn) return;

    accountEmailEl.textContent = currentUser.email || "";
    if (currentUser.plan === "lifetime") {
      accountPlanEl.textContent = t("redeem.planLifetime");
      accountPlanEl.className = "redeem-plan-pill is-pro";
    } else if (currentUser.isPro) {
      accountPlanEl.textContent = t("redeem.planAnnual");
      accountPlanEl.className = "redeem-plan-pill is-pro";
    } else {
      accountPlanEl.textContent = t("redeem.planFree");
      accountPlanEl.className = "redeem-plan-pill";
    }
  }

  // Prefill ?code=... from URL query parameter
  const initialCode = new URLSearchParams(window.location.search).get("code");
  if (initialCode && codeInput) {
    codeInput.value = initialCode.trim().toUpperCase();
  }

  emailForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    showStatus(null);
    if (!validateForm(emailForm)) return;

    const email = emailInput.value.trim();
    sendBtn.disabled = true;
    sendBtn.textContent = t("redeem.sending");

    try {
      const res = await fetch(`${API_BASE}/auth/request-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      otpForm.hidden = false;
      otpInput.value = "";
      syncFieldValidity(otpInput, false);
      otpInput.focus();

      if (data.devCode) {
        showStatus({
          kind: "success",
          raw: `${t("redeem.codeSent")} (Dev: ${data.devCode})`
        });
      } else {
        showStatus({ kind: "success", key: "redeem.codeSent" });
      }
      sendBtn.textContent = t("redeem.resendCode");
    } catch (err) {
      showStatus({
        kind: "error",
        raw: err instanceof Error ? err.message : String(err)
      });
      sendBtn.textContent = t("redeem.sendCode");
    } finally {
      sendBtn.disabled = false;
    }
  });

  otpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    showStatus(null);
    if (!validateForm(otpForm)) return;

    const email = emailInput.value.trim();
    const code = otpInput.value.trim();
    verifyBtn.disabled = true;
    verifyBtn.textContent = t("redeem.verifying");

    try {
      const res = await fetch(`${API_BASE}/auth/verify-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || `Verification failed (${res.status})`);
      }

      token = data.token;
      currentUser = data.user;
      renderAccountState();

      if (currentUser.plan === "lifetime") {
        showStatus({ kind: "success", key: "redeem.alreadyLifetime" });
      } else {
        showStatus(null);
      }

      codeInput.focus();
    } catch (err) {
      showStatus({
        kind: "error",
        raw: err instanceof Error ? err.message : String(err)
      });
    } finally {
      verifyBtn.disabled = false;
      verifyBtn.textContent = t("redeem.verify");
    }
  });

  codeForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    showStatus(null);
    if (!token) return;
    if (!validateForm(codeForm)) return;

    const code = codeInput.value.trim().toUpperCase().replace(/\s+/g, "");
    codeInput.value = code;
    submitBtn.disabled = true;
    submitBtn.textContent = t("redeem.redeeming");

    try {
      const res = await fetch(`${API_BASE}/v1/redeem`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ code })
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        token = null;
        currentUser = null;
        renderAccountState();
      }

      if (!res.ok || !data.user) {
        throw new Error(data.error || `Redemption failed (${res.status})`);
      }

      currentUser = data.user;
      renderAccountState();
      codeInput.value = "";
      syncFieldValidity(codeInput, false);

      if (currentUser.plan === "lifetime") {
        showStatus({ kind: "success", key: "redeem.successLifetime" });
      } else {
        const dateStr = currentUser.planExpiresAt
          ? new Date(currentUser.planExpiresAt).toISOString().slice(0, 10)
          : "";
        showStatus({
          kind: "success",
          key: "redeem.successAnnual",
          vars: { date: dateStr }
        });
      }
    } catch (err) {
      showStatus({
        kind: "error",
        raw: err instanceof Error ? err.message : String(err)
      });
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t("redeem.submit");
    }
  });

  switchBtn.addEventListener("click", () => {
    token = null;
    currentUser = null;
    otpForm.hidden = true;
    otpInput.value = "";
    syncFieldValidity(otpInput, false);
    sendBtn.textContent = t("redeem.sendCode");
    showStatus(null);
    renderAccountState();
    emailInput.focus();
  });

  document.addEventListener("fleetmarks:langchange", () => {
    renderAccountState();
    if (!sendBtn.disabled) {
      sendBtn.textContent = otpForm.hidden ? t("redeem.sendCode") : t("redeem.resendCode");
    }
    if (lastStatusState && lastStatusState.key) {
      showStatus(lastStatusState);
    }
  });

  renderAccountState();
})();
