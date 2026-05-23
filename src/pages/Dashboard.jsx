import { NavLink } from "react-router-dom";

import {
  getSavedTasks,
  getTaskScore,
  getRecommendationReasons,
} from "../utils/taskHelpers";

import { getSavedSettings } from "../utils/settingsHelpers";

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

export default Dashboard;