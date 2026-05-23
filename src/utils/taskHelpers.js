import tasks from "../data/tasks";

export function getSavedTasks() {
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

export function getTaskScore(task, settings) {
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

export function getRecommendationReasons(task, settings) {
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
      "It is optional, so it may be lower priority unless you want extras."
    );
  }

  return reasons;
}