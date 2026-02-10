import { useCallback, useEffect, useState } from "react";
import { Issue, mockIssues } from "../mockData/issues";

interface HeroIssueState {
  lastUpdateDay: string;
  shownIssues: string[];
  updatesCount: number;
  current: Issue | null;
  lastUpdateTime: string; // Oxirgi yangilanish vaqti
}

export function useHeroIssue(
  newIssues: Issue[] = [],
  autoUpdateInterval = 30000
) {
  const [heroIssue, setHeroIssue] = useState<Issue | null>(null);
  const [timeLeft, setTimeLeft] = useState(autoUpdateInterval / 1000);

  const initializeState = useCallback((): HeroIssueState => {
    const today = new Date().toISOString().split("T")[0];
    const now = new Date().toISOString();

    return {
      lastUpdateDay: today,
      shownIssues: [],
      updatesCount: 0,
      current: null,
      lastUpdateTime: now,
    };
  }, []);

  const updateHeroIssue = useCallback(
    (forceUpdate = false) => {
      console.log("🔧 updateHeroIssue called, forceUpdate:", forceUpdate);

      const today = new Date().toISOString().split("T")[0];
      const now = new Date().toISOString();

      // LocalStorage dan ma'lumot olish
      const storedRaw = localStorage.getItem("heroIssueState");
      let stored: HeroIssueState;

      if (storedRaw) {
        try {
          stored = JSON.parse(storedRaw);
          // Eski state larda lastUpdateTime bo'lmasligi mumkin, shuning uchun tekshiramiz
          if (!stored.lastUpdateTime) {
            stored.lastUpdateTime = now;
          }
        } catch (error) {
          console.error("❌ Error parsing stored hero issue state:", error);
          stored = initializeState();
        }
      } else {
        stored = initializeState();
      }

      console.log("📊 Current state:", {
        storedDay: stored.lastUpdateDay,
        today,
        updatesCount: stored.updatesCount,
        shownIssues: stored.shownIssues.length,
        currentIssue: stored.current?.title,
        lastUpdateTime: stored.lastUpdateTime,
      });

      // 1. Agar yangi muammo kelgan bo'lsa
      if (newIssues.length > 0) {
        console.log("🎯 New issue detected, showing new issue");
        const latestNewIssue = newIssues[0];
        const state: HeroIssueState = {
          ...stored,
          current: latestNewIssue,
          lastUpdateTime: now,
        };
        localStorage.setItem("heroIssueState", JSON.stringify(state));
        setHeroIssue(latestNewIssue);
        setTimeLeft(autoUpdateInterval / 1000);
        return;
      }

      // 2. Agar bugun emas yoki birinchi marta
      if (stored.lastUpdateDay !== today) {
        console.log("🔄 New day, resetting counter");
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
        setTimeLeft(autoUpdateInterval / 1000);
        return;
      }

      // 3. Force update yoki vaqt o'tgan bo'lsa
      let shouldUpdate = forceUpdate;

      if (!shouldUpdate && stored.lastUpdateTime) {
        try {
          const lastUpdateDate = new Date(stored.lastUpdateTime);
          const timeDiff = Date.now() - lastUpdateDate.getTime();
          shouldUpdate = timeDiff >= autoUpdateInterval;

          console.log("⏰ Time check:", {
            lastUpdate: stored.lastUpdateTime,
            now,
            diffMs: timeDiff,
            interval: autoUpdateInterval,
            shouldUpdate,
          });
        } catch (error) {
          console.error("❌ Error calculating time difference:", error);
          shouldUpdate = true; // Xato bo'lsa yangilaymiz
        }
      }

      if (shouldUpdate && stored.updatesCount < 4) {
        console.log(
          "🔄 Auto-update triggered, updates left:",
          4 - stored.updatesCount
        );

        // Barcha ko'rsatilgan muammolarni tekshirish
        const remaining = mockIssues.filter(
          (issue) => !stored.shownIssues.includes(issue.id)
        );

        console.log(
          "📋 Remaining issues:",
          remaining.length,
          "/",
          mockIssues.length
        );

        let nextIssue: Issue;
        if (remaining.length === 0) {
          console.log("🔄 All issues shown, resetting list");
          // Barcha muammolar ko'rsatildi, ro'yxatni tozalaymiz
          nextIssue = mockIssues[Math.floor(Math.random() * mockIssues.length)];
          stored.shownIssues = [nextIssue.id];
        } else {
          const randomIndex = Math.floor(Math.random() * remaining.length);
          nextIssue = remaining[randomIndex];
          console.log(
            `🎲 Selected random issue: ${nextIssue.title} (index ${randomIndex})`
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

        console.log("✅ Updated state:", {
          newIssue: nextIssue.title,
          newUpdatesCount,
          shownIssues: state.shownIssues,
        });

        localStorage.setItem("heroIssueState", JSON.stringify(state));
        setHeroIssue(nextIssue);
        setTimeLeft(autoUpdateInterval / 1000);
        return;
      }

      // 4. Agar bugun limit tugagan bo'lsa
      if (stored.updatesCount >= 24) {
        console.log("⏸️ Daily limit reached (4/4), keeping current issue");
      }

      // 5. Hozirgi muammoni ko'rsatish
      if (stored.current) {
        console.log("👁️ Showing current issue:", stored.current.title);
        setHeroIssue(stored.current);
      }
    },
    [newIssues, autoUpdateInterval, initializeState]
  );

  // Initial load
  useEffect(() => {
    console.log("🚀 Initial load of hero issue");
    updateHeroIssue();
  }, [updateHeroIssue]);

  // Timer for countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Vaqt tugagach yangilash
          updateHeroIssue(true);
          return autoUpdateInterval / 1000;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [updateHeroIssue, autoUpdateInterval]);

  // Manual update function
  const forceUpdateIssue = useCallback(() => {
    console.log("🔄 Manual force update requested");
    updateHeroIssue(true);
  }, [updateHeroIssue]);

  return {
    heroIssue,
    timeLeft,
    forceUpdateIssue,
    resetHeroIssue: () => {
      localStorage.removeItem("heroIssueState");
      updateHeroIssue();
    },
  };
}
