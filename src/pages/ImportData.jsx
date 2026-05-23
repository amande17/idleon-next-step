import { useState } from "react";
import tasks from "../data/tasks";
import { createTasksFromImportedData } from "../utils/importHelpers";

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
      task.title.trim().toLowerCase()
    );

    const newTasks = generatedTasks.filter((task) => {
      return !existingTaskTitles.includes(task.title.trim().toLowerCase());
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
      `${removedCount} generated task${
        removedCount === 1 ? "" : "s"
      } removed.`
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

export default ImportData;