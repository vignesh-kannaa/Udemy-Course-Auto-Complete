const statusEl = document.getElementById("status");
const actionButtons = {
  complete: document.getElementById("completeBtn"),
  reset: document.getElementById("resetBtn"),
  expand: document.getElementById("expandBtn"),
};

function setActiveButton(action) {
  Object.entries(actionButtons).forEach(([key, button]) => {
    button.classList.toggle("action-btn--selected", key === action);
  });
}

async function runAction(action) {
  setActiveButton(action);
  setStatus("Working…", "working");

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    setStatus("No active tab found.", "error");
    return;
  }

  const func = action === "expand" ? expandAllSections : applyModuleState;
  const args = action === "expand" ? [] : [action];

  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func,
      args,
    });
    setStatus(result?.message ?? "Done.", "success");
  } catch (err) {
    setStatus(`Error: ${err.message}`, "error");
  }
}

function setStatus(message, kind) {
  statusEl.textContent = message;
  statusEl.className = `status status--${kind ?? ""}`;
}

function expandAllSections() {
  const sectionEl = document.querySelectorAll("span[data-checked=''] + div");
  sectionEl.forEach((section) => {
    section.click();
  });
  return { message: `Opened ${sectionEl.length} section(s).` };
}

function applyModuleState(action) {
  const sectionEl = document.querySelector("section[data-purpose='sidebar']");
  if (!sectionEl) {
    return { message: "Sidebar not found on this page." };
  }

  const checkboxes = sectionEl.querySelectorAll("input[type='checkbox']");
  if (checkboxes.length === 0) {
    return { message: "No module checkboxes found." };
  }

  let changed = 0;
  checkboxes.forEach((checkbox) => {
    const shouldToggle =
      action === "complete" ? !checkbox.checked : checkbox.checked;
    if (shouldToggle) {
      checkbox.disabled = false;
      checkbox.click();
      changed++;
    }
  });

  return {
    message: `${action === "complete" ? "Completed" : "Reset"} ${changed} module(s).`,
  };
}

actionButtons.complete.addEventListener("click", () => runAction("complete"));
actionButtons.reset.addEventListener("click", () => runAction("reset"));
actionButtons.expand.addEventListener("click", () => runAction("expand"));
