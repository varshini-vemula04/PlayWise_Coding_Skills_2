/**
 * Solves the 0/1 Knapsack problem for playlist optimization.
 * 
 * @param {Array} songs - Array of song objects.
 * @param {number} maxTime - Maximum available time in minutes.
 * @returns {Object} { selected: Array, notSelected: Array, totalScore: number, totalDuration: number, efficiency: number }
 */
export const optimizePlaylist = (songs, maxTime) => {
  if (!songs || songs.length === 0 || maxTime <= 0) {
    return { selected: [], notSelected: songs || [], totalScore: 0, totalDuration: 0, efficiency: 0 };
  }

  const n = songs.length;
  // Initialize DP table
  // dp[i][w] represents the max score achievable using the first i songs with a time limit of w
  const dp = Array(n + 1).fill(0).map(() => Array(maxTime + 1).fill(0));

  // Build the DP table
  for (let i = 1; i <= n; i++) {
    const song = songs[i - 1];
    const weight = song.duration;
    const value = song.score;

    for (let w = 1; w <= maxTime; w++) {
      if (weight <= w) {
        // We can either include the song or exclude it. Take the max.
        dp[i][w] = Math.max(
          dp[i - 1][w], // Exclude
          dp[i - 1][w - weight] + value // Include
        );
      } else {
        // Song is too long to be included
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Backtracking to find the selected items
  let w = maxTime;
  const selected = [];
  const notSelected = [];

  for (let i = n; i > 0; i--) {
    // If the score comes from the top (dp[i-1][w]), the song was NOT selected
    if (dp[i][w] !== dp[i - 1][w]) {
      selected.push(songs[i - 1]);
      w -= songs[i - 1].duration;
    } else {
      notSelected.push(songs[i - 1]);
    }
  }

  // Calculate efficiency
  const totalDuration = maxTime - w;
  const efficiency = maxTime > 0 ? (totalDuration / maxTime) * 100 : 0;

  return {
    selected: selected.reverse(), // Reverse to maintain original order relatively
    notSelected: notSelected.reverse(),
    totalScore: dp[n][maxTime],
    totalDuration,
    efficiency: efficiency.toFixed(1)
  };
};
