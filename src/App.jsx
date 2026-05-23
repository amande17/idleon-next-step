import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import tasks from "./data/tasks";
import "./App.css";

function getSavedTasks() {
  const savedTasks = localStorage.getItem("idleonTasks");

  try {
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);

      if (Array.isArray(parsedTasks)) {
        return parsedTasks;
      }
    }
  } catch (error) {
    console.log("Could not load saved tasks:", error);
  }

  return tasks;
}

function getSavedSettings() {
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

function getTaskScore(task, settings) {
  let score = 0;

  if (task.priority === "High") score += 50;
  if (task.priority === "Medium") score += 30;
  if (task.priority === "Low") score += 10;

  if (task.world === settings.currentWorld) score += 25;
  if (task.world === "Account Wide") score += 20;

  if (settings.mainFocus === "Account Progress") {
    if (task.impact.includes("Account")) score += 30;
    if (task.world === "Account Wide") score += 20;
  }

  if (settings.mainFocus === "Damage") {
    if (task.impact.includes("Damage")) score += 35;
    if (task.category === "Alchemy") score += 15;
    if (task.category === "Cards") score += 10;
  }

  if (settings.mainFocus === "Accuracy") {
    if (task.impact.includes("Accuracy")) score += 35;
    if (task.category === "Alchemy") score += 15;
  }

  if (settings.mainFocus === "Defense") {
    if (task.impact.includes("Defense")) score += 35;
    if (task.category === "Alchemy") score += 15;
  }

  if (settings.mainFocus === "Skilling") {
    if (task.impact.includes("Skilling")) score += 35;
    if (task.category === "Cards") score += 10;
  }

  if (settings.mainFocus === "Push Maps") {
    if (task.impact.includes("Map")) score += 35;
    if (task.category === "Characters") score += 20;
  }

  if (settings.mainFocus === "Unlock Next World") {
    if (task.priority === "High") score += 20;
    if (task.impact.includes("Map")) score += 30;
    if (task.category === "Characters") score += 15;
  }

  if (settings.mainFocus === "Money") {
    if (task.impact.includes("Money")) score += 35;
    if (task.category === "Anvil") score += 10;
  }

  if (task.difficulty === "Easy") score += 10;
  if (task.difficulty === "Medium") score += 5;

  if (task.optional) score -= 15;

  return score;
}

function getRecommendationReasons(task, settings) {
  const reasons = [];

  if (task.priority === "High") {
    reasons.push("It is marked as a high-priority task.");
  }

  if (task.world === settings.currentWorld) {
    reasons.push(`It matches your current world: ${settings.currentWorld}.`);
  }

  if (task.world === "Account Wide") {
    reasons.push("It helps your whole account, not just one character.");
  }

  if (
    settings.mainFocus === "Account Progress" &&
    (task.impact.includes("Account") || task.world === "Account Wide")
  ) {
    reasons.push("It matches your focus on account progress.");
  }

  if (
    settings.mainFocus === "Damage" &&
    (task.impact.includes("Damage") ||
      task.category === "Alchemy" ||
      task.category === "Cards")
  ) {
    reasons.push("It supports your damage focus.");
  }

  if (
    settings.mainFocus === "Accuracy" &&
    (task.impact.includes("Accuracy") || task.category === "Alchemy")
  ) {
    reasons.push("It supports your accuracy focus.");
  }

  if (
    settings.mainFocus === "Defense" &&
    (task.impact.includes("Defense") || task.category === "Alchemy")
  ) {
    reasons.push("It supports your defense focus.");
  }

  if (
    settings.mainFocus === "Skilling" &&
    (task.impact.includes("Skilling") || task.category === "Cards")
  ) {
    reasons.push("It supports your skilling focus.");
  }

  if (
    settings.mainFocus === "Push Maps" &&
    (task.impact.includes("Map") || task.category === "Characters")
  ) {
    reasons.push("It supports your map-pushing focus.");
  }

  if (
    settings.mainFocus === "Unlock Next World" &&
    (task.impact.includes("Map") ||
      task.category === "Characters" ||
      task.priority === "High")
  ) {
    reasons.push("It helps with pushing toward the next world.");
  }

  if (settings.mainFocus === "Money" && task.impact.includes("Money")) {
    reasons.push("It supports your money focus.");
  }

  if (task.difficulty === "Easy") {
    reasons.push("It is an easy task, so it is a good quick win.");
  }

  if (task.optional) {
    reasons.push(
      "It is optional, so it may be lower priority unless you want extras.",
    );
  }

  return reasons;
}

function createTasksFromImportedData(importedData) {
  const generatedTasks = [];

  if (!importedData) {
    return generatedTasks;
  }

  generatedTasks.push({
    id: Date.now() + 1,
    title: "Review Imported Account Data",
    category: "Import",
    world: "Account Wide",
    priority: "High",
    difficulty: "Easy",
    impact: "Account Progress",
    timeEstimate: "5 minutes",
    status: "Not Started",
    completed: false,
    optional: false,
    reason:
      "You imported account data, so the first step is reviewing what information the app found.",
    steps: [
      "Go to the Import page.",
      "Check the preview keys.",
      "Look for important sections like characters, stamps, alchemy, or worlds.",
      "Use the imported data to decide what rules we should build next.",
    ],
  });

  if (importedData.characters) {
    generatedTasks.push({
      id: Date.now() + 2,
      title: "Review Imported Characters",
      category: "Characters",
      world: "Account Wide",
      priority: "Medium",
      difficulty: "Easy",
      impact: "Map Progress",
      timeEstimate: "10 minutes",
      status: "Not Started",
      completed: false,
      optional: false,
      reason:
        "Your imported data includes characters, so the app can start helping you review character progress.",
      steps: [
        "Open the imported data preview.",
        "Find the characters section.",
        "Check which character is your strongest pusher.",
        "Decide which character should get the best gear and cards.",
      ],
    });
  }

  if (importedData.stamps) {
    generatedTasks.push({
      id: Date.now() + 3,
      title: "Review Imported Stamps",
      category: "Stamps",
      world: "W1",
      priority: "High",
      difficulty: "Easy",
      impact: "Account Progress",
      timeEstimate: "10 minutes",
      status: "Not Started",
      completed: false,
      optional: false,
      reason:
        "Your imported data includes stamps, and stamps are one of the best account-wide upgrades.",
      steps: [
        "Open your stamps data.",
        "Look for low-level or cheap stamps.",
        "Upgrade easy stamps first.",
        "Check if stamp upgrades improve your current focus.",
      ],
    });
  }

  if (importedData.alchemy) {
    generatedTasks.push({
      id: Date.now() + 4,
      title: "Review Imported Alchemy",
      category: "Alchemy",
      world: "W2",
      priority: "High",
      difficulty: "Medium",
      impact: "Damage / Accuracy / Defense",
      timeEstimate: "15 minutes",
      status: "Not Started",
      completed: false,
      optional: false,
      reason:
        "Your imported data includes alchemy, which is a major progression system for damage, accuracy, defense, and account growth.",
      steps: [
        "Open your alchemy data.",
        "Check important bubbles like Shaquracy and FMJ.",
        "Look for cheap upgrades.",
        "Prioritize bubbles that match your current focus.",
      ],
    });
  }

  if (importedData.currentWorld) {
    generatedTasks.push({
      id: Date.now() + 5,
      title: `Plan Around ${importedData.currentWorld}`,
      category: "Planning",
      world: importedData.currentWorld,
      priority: "Medium",
      difficulty: "Easy",
      impact: "Account Progress",
      timeEstimate: "5 minutes",
      status: "Not Started",
      completed: false,
      optional: false,
      reason:
        "Your imported data includes a current world, so the app can start organizing tasks around where you are in the game.",
      steps: [
        "Check your current world from the imported data.",
        "Compare it with your Settings page.",
        "Make sure your app settings match your actual game progress.",
        "Focus on systems from your current world and earlier worlds.",
      ],
    });
  }

  return generatedTasks;
}

function Dashboard() {
  const taskList = getSavedTasks();
  const settings = getSavedSettings();

  const completedCount = taskList.filter((task) => task.completed).length;
  const incompleteTasks = taskList.filter((task) => !task.completed);

  const recommendedTasks = [...incompleteTasks]
    .filter((task) => {
      if (settings.hideOptionalByDefault && task.optional) {
        return false;
      }

      if (settings.overwhelmedMode) {
        return task.priority === "High" || task.difficulty === "Easy";
      }

      return true;
    })
    .map((task) => {
      return {
        ...task,
        score: getTaskScore(task, settings),
      };
    })
    .sort((a, b) => b.score - a.score);

  const nextTask = recommendedTasks[0];

  const recommendationReasons = nextTask
    ? getRecommendationReasons(nextTask, settings)
    : [];

  const progressPercent =
    taskList.length === 0
      ? 0
      : Math.round((completedCount / taskList.length) * 100);

  const topTasks = recommendedTasks.slice(0, 3);

  const quickWins = [...incompleteTasks]
    .filter((task) => task.difficulty === "Easy")
    .slice(0, 3);

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Idleon Command Center</p>
        <h1>Idleon Next Step</h1>
        <p>
          Track your progress, organize the chaos, and figure out what to work
          on next.
        </p>
      </section>

      <section className="settings-strip">
        <span>Current World: {settings.currentWorld}</span>
        <span>Focus: {settings.mainFocus}</span>
        {settings.overwhelmedMode && <span>Overwhelmed Mode: On</span>}
        {settings.hideOptionalByDefault && <span>Optional Hidden</span>}
      </section>

      <section className="dashboard-grid">
        <div className="card card--highlight dashboard-next">
          <p className="card__label">Smart Next Best Action</p>

          {nextTask ? (
            <>
              <h2>{nextTask.title}</h2>
              <p>{nextTask.reason}</p>

              <div className="mini-meta">
                <span>{nextTask.priority}</span>
                <span>{nextTask.world}</span>
                <span>{nextTask.timeEstimate}</span>
                <span>Score: {nextTask.score}</span>
              </div>

              <div className="recommendation-box">
                <h3>Why this task?</h3>

                <ul>
                  {recommendationReasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}
                </ul>
              </div>

              <NavLink className="button-link" to="/tasks">
                Go to Tasks
              </NavLink>
            </>
          ) : (
            <>
              <h2>Everything is complete</h2>
              <p>You cleared every task. Icon behavior, honestly.</p>
            </>
          )}
        </div>

        <div className="card">
          <p className="card__label">Progress</p>
          <h2>{progressPercent}%</h2>
          <p>
            {completedCount} of {taskList.length} tasks completed.
          </p>

          <div className="progress-bar">
            <span style={{ width: `${progressPercent}%` }}></span>
          </div>
        </div>

        <div className="card">
          <p className="card__label">Remaining</p>
          <h2>{incompleteTasks.length}</h2>
          <p>Tasks still need attention.</p>
        </div>
      </section>

      <section className="dashboard-sections">
        <div className="panel">
          <div className="panel__header">
            <p className="eyebrow">Smart Queue</p>
            <h2>Top 3 Recommended Tasks</h2>
          </div>

          <div className="mini-task-list">
            {topTasks.map((task) => (
              <div className="mini-task" key={task.id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>
                    {task.category} • {task.world} • Score: {task.score}
                  </p>
                </div>

                <span
                  className={`priority priority--${task.priority.toLowerCase()}`}
                >
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel__header">
            <p className="eyebrow">Low Stress Mode</p>
            <h2>Quick Wins</h2>
          </div>

          <div className="mini-task-list">
            {quickWins.map((task) => (
              <div className="mini-task" key={task.id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.timeEstimate}</p>
                </div>

                <span className="pill">{task.difficulty}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Tasks() {
  const [openTaskId, setOpenTaskId] = useState(null);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [worldFilter, setWorldFilter] = useState("All");
  const [hideOptional, setHideOptional] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);

  const [taskList, setTaskList] = useState(() => {
    const savedTasks = localStorage.getItem("idleonTasks");

    try {
      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
          return parsedTasks;
        }
      }
    } catch (error) {
      console.log("Could not load saved tasks:", error);
    }

    return tasks;
  });

  function saveTasks(updatedTasks) {
    setTaskList(updatedTasks);
    localStorage.setItem("idleonTasks", JSON.stringify(updatedTasks));
  }

  function toggleTask(taskId) {
    setOpenTaskId(openTaskId === taskId ? null : taskId);
  }

  function toggleComplete(taskId) {
    const updatedTasks = taskList.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: !task.completed,
          status: task.completed ? "Not Started" : "Done",
        };
      }

      return task;
    });

    saveTasks(updatedTasks);
  }

  const completedCount = taskList.filter((task) => task.completed).length;

  const filteredTasks = taskList.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.category.toLowerCase().includes(search.toLowerCase()) ||
      task.impact.toLowerCase().includes(search.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    const matchesWorld = worldFilter === "All" || task.world === worldFilter;

    const matchesOptional = !hideOptional || !task.optional;

    const matchesCompleted = !hideCompleted || !task.completed;

    return (
      matchesSearch &&
      matchesPriority &&
      matchesWorld &&
      matchesOptional &&
      matchesCompleted
    );
  });

  return (
    <main className="page">
      <div className="page__header">
        <p className="eyebrow">Task Tracker</p>
        <h1>Idleon Tasks</h1>
        <p>
          Filter your tasks, open the steps, and mark things complete as you
          work through your account upgrades.
        </p>
      </div>

      <section className="progress-summary">
        <div>
          <span>Completed</span>
          <strong>
            {completedCount} / {taskList.length}
          </strong>
        </div>

        <div className="progress-bar">
          <span
            style={{
              width: `${(completedCount / taskList.length) * 100}%`,
            }}
          ></span>
        </div>
      </section>

      <section className="filters">
        <div className="filter-group filter-group--search">
          <label htmlFor="search">Search tasks</label>
          <input
            id="search"
            type="text"
            placeholder="Search Alchemy, Stamps, Damage..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="world">World</label>
          <select
            id="world"
            value={worldFilter}
            onChange={(event) => setWorldFilter(event.target.value)}
          >
            <option>All</option>
            <option>Account Wide</option>
            <option>W1</option>
            <option>W2</option>
            <option>W3</option>
            <option>W4</option>
            <option>W5</option>
            <option>W6</option>
          </select>
        </div>

        <label className="toggle-filter">
          <input
            type="checkbox"
            checked={hideOptional}
            onChange={(event) => setHideOptional(event.target.checked)}
          />
          Hide optional
        </label>

        <label className="toggle-filter">
          <input
            type="checkbox"
            checked={hideCompleted}
            onChange={(event) => setHideCompleted(event.target.checked)}
          />
          Hide completed
        </label>
      </section>

      <p className="results-count">
        Showing {filteredTasks.length} of {taskList.length} tasks
      </p>

      <section className="task-grid">
        {filteredTasks.map((task) => {
          const isOpen = openTaskId === task.id;

          return (
            <article
              className={`task-card task-card--complex ${
                task.completed ? "task-card--completed" : ""
              }`}
              key={task.id}
            >
              <div className="task-card__top">
                <div className="task-card__badges">
                  <span
                    className={`priority priority--${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>

                  <span className="pill">{task.world}</span>

                  {task.optional && (
                    <span className="pill pill--optional">Optional</span>
                  )}
                </div>

                <span className="status-badge">{task.status}</span>
              </div>

              <div className="task-card__body">
                <p className="task-card__category">{task.category}</p>

                <h2>{task.title}</h2>

                <p className="task-card__reason">{task.reason}</p>

                <div className="task-stats">
                  <div>
                    <span>Difficulty</span>
                    <strong>{task.difficulty}</strong>
                  </div>

                  <div>
                    <span>Time</span>
                    <strong>{task.timeEstimate}</strong>
                  </div>

                  <div>
                    <span>Impact</span>
                    <strong>{task.impact}</strong>
                  </div>
                </div>

                <div className="step-preview">
                  <div className="step-preview__header">
                    <span>Steps</span>
                    <span>
                      {task.steps.length} step
                      {task.steps.length > 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="progress-dots">
                    {task.steps.map((step, index) => (
                      <span key={index}></span>
                    ))}
                  </div>
                </div>

                {isOpen && (
                  <div className="task-steps">
                    <h3>What to do</h3>

                    <ol>
                      {task.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>

              <div className="task-card__footer">
                <button
                  className="button-secondary"
                  onClick={() => toggleComplete(task.id)}
                >
                  {task.completed ? "Undo Complete" : "Mark Complete"}
                </button>

                <button onClick={() => toggleTask(task.id)}>
                  {isOpen ? "Hide Steps" : "View Steps"}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

function Planner() {
  return (
    <main className="page">
      <h1>Planner</h1>
      <p>Daily, weekly, and long-term goals will go here.</p>
    </main>
  );
}

function Characters() {
  return (
    <main className="page">
      <h1>Characters</h1>
      <p>Each character gets their own tracking card.</p>
    </main>
  );
}

function Systems() {
  return (
    <main className="page">
      <h1>Systems</h1>
      <p>Stamps, Alchemy, Construction, Lab, Sailing, and more.</p>
    </main>
  );
}

function ImportData() {
  const [jsonText, setJsonText] = useState(() => {
    return localStorage.getItem("idleonImportedJsonText") || "";
  });

  const [importStatus, setImportStatus] = useState("");

  const [previewData, setPreviewData] = useState(() => {
    const savedData = localStorage.getItem("idleonImportedData");

    try {
      if (savedData) {
        return JSON.parse(savedData);
      }
    } catch (error) {
      console.log("Could not load imported data:", error);
    }

    return null;
  });

  function validateJson() {
    try {
      const parsedData = JSON.parse(jsonText);

      setPreviewData(parsedData);
      setImportStatus("Valid JSON! Imported data was saved.");
      localStorage.setItem("idleonImportedJsonText", jsonText);
      localStorage.setItem("idleonImportedData", JSON.stringify(parsedData));
    } catch (error) {
      setImportStatus(
        "That is not valid JSON yet. Check for missing commas, brackets, or quotes."
      );
      setPreviewData(null);
      console.log("Invalid JSON:", error);
    }
  }

  function clearImport() {
    setJsonText("");
    setPreviewData(null);
    setImportStatus("");
    localStorage.removeItem("idleonImportedJsonText");
    localStorage.removeItem("idleonImportedData");
  }

  function generateTasksFromImport() {
    if (!previewData) {
      setImportStatus("Import valid JSON first before generating tasks.");
      return;
    }

    const savedTasks = localStorage.getItem("idleonTasks");
    let currentTasks = tasks;

    try {
      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
          currentTasks = parsedTasks;
        }
      }
    } catch (error) {
      console.log("Could not load saved tasks:", error);
    }

    const generatedTasks = createTasksFromImportedData(previewData);

    if (generatedTasks.length === 0) {
      setImportStatus("No tasks could be generated from this import yet.");
      return;
    }

    const existingTaskTitles = currentTasks.map((task) =>
      task.title.toLowerCase()
    );

    const newTasks = generatedTasks.filter((task) => {
      return !existingTaskTitles.includes(task.title.toLowerCase());
    });

    if (newTasks.length === 0) {
      setImportStatus(
        "No new tasks were added. These generated tasks already exist."
      );
      return;
    }

    const updatedTasks = [...currentTasks, ...newTasks];

    localStorage.setItem("idleonTasks", JSON.stringify(updatedTasks));

    setImportStatus(
      `${newTasks.length} new task${newTasks.length > 1 ? "s" : ""} added. ${
        generatedTasks.length - newTasks.length
      } duplicate task${
        generatedTasks.length - newTasks.length === 1 ? "" : "s"
      } skipped.`
    );
  }

function removeGeneratedTasks() {
  const savedTasks = localStorage.getItem("idleonTasks");

  let currentTasks = tasks;

  try {
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);

      if (Array.isArray(parsedTasks)) {
        currentTasks = parsedTasks;
      }
    }
  } catch (error) {
    console.log("Could not load saved tasks:", error);
  }

  const generatedTaskTitles = [
    "Review Imported Account Data",
    "Review Imported Characters",
    "Review Imported Stamps",
    "Review Imported Alchemy",
  ];

  const filteredTasks = currentTasks.filter((task) => {
    const isNewGeneratedTask = task.source === "import";
    const isOldGeneratedTask = generatedTaskTitles.includes(task.title);
    const isGeneratedPlanningTask =
      task.category === "Planning" && task.title.startsWith("Plan Around");

    return (
      !isNewGeneratedTask &&
      !isOldGeneratedTask &&
      !isGeneratedPlanningTask
    );
  });

  localStorage.setItem("idleonTasks", JSON.stringify(filteredTasks));

  const removedCount = currentTasks.length - filteredTasks.length;

  setImportStatus(
    `${removedCount} generated task${removedCount === 1 ? "" : "s"} removed.`
  );
}

  const previewKeys =
    previewData && typeof previewData === "object"
      ? Object.keys(previewData).slice(0, 12)
      : [];

  return (
    <main className="page">
      <div className="page__header">
        <p className="eyebrow">Import Center</p>
        <h1>Import Idleon Data</h1>
        <p>
          Paste Idleon Efficiency raw JSON here. For now, this page validates
          and saves the data. Later, we’ll teach the app how to turn it into
          personalized tasks.
        </p>
      </div>

      <section className="import-layout">
        <div className="import-card">
          <label htmlFor="jsonImport">Paste JSON</label>

          <textarea
            id="jsonImport"
            value={jsonText}
            onChange={(event) => setJsonText(event.target.value)}
            placeholder='Paste raw JSON here, like: { "characters": [], "stamps": {} }'
          ></textarea>

          <div className="import-actions">
  <button onClick={validateJson}>Validate & Save</button>

  <button
    className="button-secondary"
    onClick={generateTasksFromImport}
  >
    Generate Tasks
  </button>

  <button
    className="button-secondary"
    onClick={removeGeneratedTasks}
  >
    Remove Generated Tasks
  </button>

  <button className="button-secondary" onClick={clearImport}>
    Clear Import
  </button>
</div>

          {importStatus && <p className="import-status">{importStatus}</p>}
        </div>

        <div className="import-card import-preview">
          <p className="eyebrow">Preview</p>
          <h2>Imported Data</h2>

          {previewData ? (
            <>
              <p>
                Data type:{" "}
                <strong>
                  {Array.isArray(previewData) ? "Array" : typeof previewData}
                </strong>
              </p>

              <p>
                Top-level keys found: <strong>{previewKeys.length}</strong>
              </p>

              {previewKeys.length > 0 ? (
                <div className="key-list">
                  {previewKeys.map((key) => (
                    <span key={key}>{key}</span>
                  ))}
                </div>
              ) : (
                <p>No top-level keys found.</p>
              )}
            </>
          ) : (
            <p>
              No imported data yet. Paste JSON on the left and click validate.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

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

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <aside className="sidebar">
          <div className="logo">
            <span>✦</span>
            <div>
              <h2>Idleon</h2>
              <p>Next Step</p>
            </div>
          </div>

          <nav className="nav">
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/tasks">Tasks</NavLink>
            <NavLink to="/planner">Planner</NavLink>
            <NavLink to="/characters">Characters</NavLink>
            <NavLink to="/systems">Systems</NavLink>
            <NavLink to="/import">Import</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>
        </aside>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/systems" element={<Systems />} />
          <Route path="/import" element={<ImportData />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
