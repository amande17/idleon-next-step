import { useState } from "react";
import tasks from "../data/tasks";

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

  const progressPercent =
    taskList.length === 0
      ? 0
      : Math.round((completedCount / taskList.length) * 100);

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
          <span style={{ width: `${progressPercent}%` }}></span>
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

export default Tasks;