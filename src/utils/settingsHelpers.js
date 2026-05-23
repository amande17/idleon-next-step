export function getSavedSettings() {
  const savedSettings = localStorage.getItem("idleonSettings");

  try {
    if (savedSettings) {
      const parsedSettings = JSON.parse(savedSettings);

      return {
        currentWorld: parsedSettings.currentWorld || "W3",
        mainFocus: parsedSettings.mainFocus || "Account Progress",
        overwhelmedMode: parsedSettings.overwhelmedMode || false,
        hideOptionalByDefault: parsedSettings.hideOptionalByDefault || false,
      };
    }
  } catch (error) {
    console.log("Could not load settings:", error);
  }

  return {
    currentWorld: "W3",
    mainFocus: "Account Progress",
    overwhelmedMode: false,
    hideOptionalByDefault: false,
  };
}