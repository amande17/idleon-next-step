export function createTasksFromImportedData(importedData) {
  const generatedTasks = [];

  if (!importedData) {
    return generatedTasks;
  }

  generatedTasks.push({
    id: Date.now() + 1,
    title: "Review Imported Account Data",
    category: "Import",
    source: "import",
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
      source: "import",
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
      source: "import",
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
      source: "import",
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
      source: "import",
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