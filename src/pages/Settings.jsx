import { useState } from "react";

function Settings() {
  const [settings, setSettings] = useState(() => {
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
  });

  function updateSetting(settingName, value) {
    const updatedSettings = {
      ...settings,
      [settingName]: value,
    };

    setSettings(updatedSettings);
    localStorage.setItem("idleonSettings", JSON.stringify(updatedSettings));
  }

  return (
    <main className="page">
      <div className="page__header">
        <p className="eyebrow">App Preferences</p>
        <h1>Settings</h1>
        <p>
          Tell the app where you are in Idleon and what you care about most.
          Later, these settings will help decide what task should come next.
        </p>
      </div>

      <section className="settings-grid">
        <div className="settings-card">
          <label htmlFor="currentWorld">Current World</label>
          <select
            id="currentWorld"
            value={settings.currentWorld}
            onChange={(event) =>
              updateSetting("currentWorld", event.target.value)
            }
          >
            <option>W1</option>
            <option>W2</option>
            <option>W3</option>
            <option>W4</option>
            <option>W5</option>
            <option>W6</option>
          </select>

          <p>This tells the app which systems should matter most right now.</p>
        </div>

        <div className="settings-card">
          <label htmlFor="mainFocus">Main Focus</label>
          <select
            id="mainFocus"
            value={settings.mainFocus}
            onChange={(event) => updateSetting("mainFocus", event.target.value)}
          >
            <option>Account Progress</option>
            <option>Push Maps</option>
            <option>Damage</option>
            <option>Accuracy</option>
            <option>Defense</option>
            <option>Skilling</option>
            <option>Money</option>
            <option>Unlock Next World</option>
          </select>

          <p>
            This helps the app choose between damage, skilling, pushing, and
            long-term upgrades.
          </p>
        </div>

        <label className="settings-toggle">
          <input
            type="checkbox"
            checked={settings.overwhelmedMode}
            onChange={(event) =>
              updateSetting("overwhelmedMode", event.target.checked)
            }
          />

          <div>
            <strong>Overwhelmed Mode</strong>
            <p>Only show a smaller, calmer list of important tasks.</p>
          </div>
        </label>

        <label className="settings-toggle">
          <input
            type="checkbox"
            checked={settings.hideOptionalByDefault}
            onChange={(event) =>
              updateSetting("hideOptionalByDefault", event.target.checked)
            }
          />

          <div>
            <strong>Hide Optional by Default</strong>
            <p>Keep optional tasks out of the way unless you want them.</p>
          </div>
        </label>
      </section>

      <section className="settings-preview">
        <p className="eyebrow">Current Setup</p>
        <h2>
          You are in {settings.currentWorld} focusing on {settings.mainFocus}.
        </h2>

        {settings.overwhelmedMode ? (
          <p>Overwhelmed Mode is on. We’ll keep things simple.</p>
        ) : (
          <p>Full task mode is on. You’ll see more recommendations.</p>
        )}
      </section>
    </main>
  );
}

export default Settings;