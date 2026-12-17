// progress.js
// Small pure functions that turn saved quiz history into numbers for the screens.
// "Pure" means: same input always gives the same output, nothing is saved or changed.
//
// One history entry looks like this:
//   { id, categoryKey, categoryTitle, score, total, date }

// Percentage helper that never divides by zero.
export function getPercent(part, whole) {
  if (!whole) {
    return 0;
  }
  return Math.round((part / whole) * 100);
}

// Totals across all quizzes.
export function calculateTotals(history) {
  let attempted = 0;
  let correct = 0;

  history.forEach((entry) => {
    attempted += entry.total;
    correct += entry.score;
  });

  return {
    attempted,
    correct,
    incorrect: attempted - correct,
    accuracy: getPercent(correct, attempted),
  };
}

// Performance for each aptitude category.
// bestPercent = highest single-quiz score in that category.
export function getCategoryStats(history, categories) {
  return categories.map((category) => {
    const entries = history.filter((entry) => entry.categoryKey === category.key);

    let attempted = 0;
    let correct = 0;
    let bestPercent = 0;

    entries.forEach((entry) => {
      attempted += entry.total;
      correct += entry.score;
      bestPercent = Math.max(bestPercent, getPercent(entry.score, entry.total));
    });

    return {
      key: category.key,
      title: category.title,
      attempts: entries.length,
      attempted,
      correct,
      accuracy: getPercent(correct, attempted),
      bestPercent,
    };
  });
}

// Overall progress = average of the best score in every category.
// A category that has never been attempted counts as 0.
export function getOverallProgress(categoryStats) {
  if (categoryStats.length === 0) {
    return 0;
  }
  const total = categoryStats.reduce((sum, stat) => sum + stat.bestPercent, 0);
  return Math.round(total / categoryStats.length);
}

// "Good morning" / "Good afternoon" / "Good evening"
export function getGreeting(hour) {
  if (hour < 12) {
    return 'Good morning';
  }
  if (hour < 17) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

const MOTIVATION_MESSAGES = [
  'Small steps every day lead to big results.',
  'Practice makes you confident. Keep going!',
  'Every question you solve makes you stronger.',
  'Consistency beats talent when talent does not work hard.',
  'Your future self will thank you for practising today.',
  'Mistakes are proof that you are trying. Learn from them.',
  'One quiz a day keeps the placement stress away.',
];

// Picks a message based on the day of the year, so it changes daily
// but does not flicker every time the screen refreshes.
export function getMotivationMessage(date) {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - startOfYear) / 86400000);
  return MOTIVATION_MESSAGES[dayOfYear % MOTIVATION_MESSAGES.length];
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// Turns a saved date text into something like "15 Dec 2026, 9:41 PM".
export function formatDate(isoText) {
  const date = new Date(isoText);
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}, ${hours}:${minutes} ${period}`;
}
