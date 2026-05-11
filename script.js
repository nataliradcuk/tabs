document.addEventListener("DOMContentLoaded", () => {
  const tablist = document.querySelector('[role="tablist"]');
  const tabs = tablist.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');

  const activateTab = (tabToActivate) => {
    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", "false");
      tab.setAttribute("tabindex", "-1");
    });

    panels.forEach((panel) => {
      panel.setAttribute("hidden", "true");
    });

    tabToActivate.setAttribute("aria-selected", "true");
    tabToActivate.setAttribute("tabindex", "0");

    const targetPanelId = tabToActivate.getAttribute("aria-controls");
    const targetPanel = document.getElementById(targetPanelId);
    targetPanel.removeAttribute("hidden");
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      activateTab(e.currentTarget);
    });
  });

  tablist.addEventListener("keydown", (e) => {
    const currentTab = e.target;
    const currentIndex = Array.from(tabs).indexOf(currentTab);
    let nextIndex;

    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      e.preventDefault();

      switch (e.key) {
        case "ArrowRight":
          nextIndex = (currentIndex + 1) % tabs.length;
          break;
        case "ArrowLeft":
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
      }

      const nextTab = tabs[nextIndex];
      nextTab.focus();
      activateTab(nextTab);
    }
  });
});
