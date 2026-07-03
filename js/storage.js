/* Progress persistence (localStorage) + stats helpers. */

const Store = (() => {
  const KEY = "mathapp.v1";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || { concepts: {} };
    } catch {
      return { concepts: {} };
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function conceptState(conceptId) {
    const d = load();
    return d.concepts[conceptId] || { unlockedLevel: 1, attempts: [] };
  }

  /** Record a finished quiz attempt. times = seconds per question. */
  function recordAttempt(conceptId, attempt) {
    const d = load();
    if (!d.concepts[conceptId]) d.concepts[conceptId] = { unlockedLevel: 1, attempts: [] };
    const c = d.concepts[conceptId];
    c.attempts.push(attempt);
    if (attempt.mode === "quiz" && attempt.score >= attempt.passScore && attempt.level >= c.unlockedLevel) {
      c.unlockedLevel = Math.min(attempt.level + 1, attempt.maxLevel || 7);
    }
    save(d);
    return c;
  }

  function mean(arr) {
    if (!arr.length) return 0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  function median(arr) {
    if (!arr.length) return 0;
    const s = [...arr].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  function fmtSec(s) {
    if (s >= 60) return `${Math.floor(s / 60)}m ${Math.round(s % 60)}s`;
    return `${s.toFixed(1)}s`;
  }

  function resetAll() {
    localStorage.removeItem(KEY);
  }

  /* ----- Rewards ----- */

  function rewardsState() {
    const d = load();
    return d.rewards || { unlocked: [] };
  }

  function unlockFact(id) {
    const d = load();
    if (!d.rewards) d.rewards = { unlocked: [] };
    if (!d.rewards.unlocked.includes(id)) d.rewards.unlocked.push(id);
    save(d);
  }

  /** Total points earned across all concepts (from quiz attempts). */
  function totalPointsEarned() {
    const d = load();
    let sum = 0;
    for (const c of Object.values(d.concepts || {})) {
      for (const a of c.attempts || []) sum += a.pointsEarned || 0;
    }
    return sum;
  }

  return { conceptState, recordAttempt, mean, median, fmtSec, resetAll, rewardsState, unlockFact, totalPointsEarned };
})();
