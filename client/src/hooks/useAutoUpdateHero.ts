import { useCallback, useEffect, useState } from "react";
import { Issue, mockIssues } from "../mockData/issues";

interface HeroIssueState {
  lastUpdateDay: string;
  shownIssues: string[];
  updatesCount: number;
  current: Issue | null;
  lastUpdateTime: string;
}

export function useHeroIssue(
  newIssues: Issue[] = [],
  autoUpdateInterval = 30000
) {
  // 30 soniya
  const [heroIssue, setHeroIssue] = useState<Issue | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string>(
    new Date().toISOString()
  );

  const updateHeroIssue = useCallback(
    (forceUpdate = false) => {
      const today = new Date().toISOString().split("T")[0];
      const now = new Date().toISOString();

      const storedRaw = localStorage.getItem("heroIssueState");
      let stored: HeroIssueState = {
        lastUpdateDay: today,
        shownIssues: [],
        updatesCount: 0,
        current: null,
        lastUpdateTime: now,
      };

      if (storedRaw) {
        try {
          stored = JSON.parse(storedRaw);
        } catch (error) {
          console.error("Error parsing stored hero issue state:", error);
        }
      }

      // DEBUG: Keling, console ga ma'lumot chiqaramiz
      console.log("Hero Issue Update Triggered:", {
        forceUpdate,
        today,
        storedDay: stored.lastUpdateDay,
        updatesCount: stored.updatesCount,
        shownIssues: stored.shownIssues,
        currentIssue: stored.current?.title,
      });

      // 1. Agar yangi muammo kelgan bo'lsa → uni ko'rsatamiz (priority)
      if (newIssues.length > 0) {
        console.log("New issue detected, showing new issue");
        const latestNewIssue = newIssues[0];
        const state: HeroIssueState = {
          ...stored,
          current: latestNewIssue,
          lastUpdateTime: now,
        };
        localStorage.setItem("heroIssueState", JSON.stringify(state));
        setHeroIssue(latestNewIssue);
        setLastUpdate(now);
        return;
      }

      // 2. Agar bugun emas yoki birinchi marta → reset
      if (stored.lastUpdateDay !== today || !stored.current) {
        console.log("New day or first time, resetting");
        const firstIssue = mockIssues[0];
        const state: HeroIssueState = {
          lastUpdateDay: today,
          shownIssues: [firstIssue.id],
          updatesCount: 1,
          current: firstIssue,
          lastUpdateTime: now,
        };
        localStorage.setItem("heroIssueState", JSON.stringify(state));
        setHeroIssue(firstIssue);
        setLastUpdate(now);
        return;
      }

      // 3. Force update bo'lsa yoki vaqt o'tgan bo'lsa → random next issue
      const lastUpdateDate = new Date(stored.lastUpdateTime);
      const timeDiff = Date.now() - lastUpdateDate.getTime();
      const shouldUpdate = forceUpdate || timeDiff >= autoUpdateInterval;

      if (shouldUpdate && stored.updatesCount < 4) {
        console.log("Auto-update triggered, finding next issue");
        const remaining = mockIssues.filter(
          (issue) => !stored.shownIssues.includes(issue.id)
        );

        let nextIssue: Issue;
        if (remaining.length === 0) {
          console.log("All issues shown, resetting list");
          // Barcha muammolar ko'rsatildi, yangilaymiz
          nextIssue = mockIssues[Math.floor(Math.random() * mockIssues.length)];
          stored.shownIssues = [nextIssue.id];
        } else {
          const randomIndex = Math.floor(Math.random() * remaining.length);
          nextIssue = remaining[randomIndex];
          console.log(
            `Selected random issue: ${nextIssue.title} (${randomIndex}/${remaining.length})`
          );
        }

        const newUpdatesCount = stored.updatesCount + 1;
        const state: HeroIssueState = {
          ...stored,
          current: nextIssue,
          shownIssues: [...stored.shownIssues, nextIssue.id],
          updatesCount: newUpdatesCount,
          lastUpdateTime: now,
        };

        console.log("Updated state:", {
          newIssue: nextIssue.title,
          updatesCount: newUpdatesCount,
          shownIssues: state.shownIssues.length,
        });

        localStorage.setItem("heroIssueState", JSON.stringify(state));
        setHeroIssue(nextIssue);
        setLastUpdate(now);
        return;
      }

      // 4. Agar bugun limit tugagan bo'lsa → oldingi ma'lumot
      if (stored.current) {
        console.log(
          "Daily limit reached or not time yet, showing current issue"
        );
        setHeroIssue(stored.current);
        setLastUpdate(stored.lastUpdateTime);
      }
    },
    [newIssues, autoUpdateInterval]
  );

  // Initial load
  useEffect(() => {
    console.log("Initial load of hero issue");
    updateHeroIssue();
  }, [updateHeroIssue]);

  // Auto-update timer
  useEffect(() => {
    console.log("Setting up auto-update timer for", autoUpdateInterval, "ms");

    const timer = setInterval(() => {
      console.log("Auto-update timer triggered");
      updateHeroIssue(true);
    }, autoUpdateInterval);

    return () => {
      console.log("Cleaning up auto-update timer");
      clearInterval(timer);
    };
  }, [updateHeroIssue, autoUpdateInterval]);

  // Manual update function
  const forceUpdateIssue = useCallback(() => {
    console.log("Manual force update requested");
    updateHeroIssue(true);
  }, [updateHeroIssue]);

  return { heroIssue, lastUpdate, forceUpdateIssue };
}
