export function debugHeroIssue() {
  console.clear();
  console.log("=== HERO ISSUE DEBUG MODE ===");

  const stored = localStorage.getItem("heroIssueState");
  if (!stored) {
    console.log("❌ No hero issue state found in localStorage");
    return;
  }

  try {
    const state = JSON.parse(stored);
    const today = new Date().toISOString().split("T")[0];

    console.log("📅 Today:", today);
    console.log("📅 Stored day:", state.lastUpdateDay);
    console.log("🔄 Updates today:", state.updatesCount, "/ 4");
    console.log("📋 Shown issues:", state.shownIssues.length);
    console.log("🎯 Current issue:", state.current?.title || "None");
    console.log(
      "⏰ Last update:",
      new Date(state.lastUpdateTime).toLocaleTimeString()
    );

    // Check if auto-update should happen
    const lastUpdate = new Date(state.lastUpdateTime);
    const now = new Date();
    const diffMs = now.getTime() - lastUpdate.getTime();
    const diffSec = Math.floor(diffMs / 1000);

    console.log("⏳ Time since last update:", diffSec, "seconds");
    console.log(
      "✅ Should update?",
      diffSec >= 30 && state.updatesCount < 4 ? "YES" : "NO"
    );
  } catch (error) {
    console.error("❌ Error parsing state:", error);
  }
}

// Har 10 soniyada debug info chiqarish
export function startDebugMode() {
  setInterval(debugHeroIssue, 10000);
  debugHeroIssue(); // Boshlang'ich ma'lumot
}
