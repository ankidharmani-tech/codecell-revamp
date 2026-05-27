export interface Problem {
  id: string;
  label: string; // A, B, C, D, E
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  topics: string[];
  solvedCount: number;
  totalAttempts: number;
  status: 'solved' | 'attempted' | 'untouched' | 'locked';
  points: number;
}

export interface Week {
  id: number;
  name: string;
  status: 'active' | 'completed' | 'locked';
  problems: Problem[];
  startDate: string;
  endDate: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  problemsSolved: number;
  totalProblems: number;
  trend: 'up' | 'down' | 'stable';
  lastActive: string;
}

export interface ActivityFeedItem {
  id: string;
  username: string;
  action: string;
  problem: string;
  week: string;
  timestamp: string;
}

export const mockWeeks: Week[] = [
  {
    id: 1,
    name: "Week 1",
    status: "completed",
    startDate: "2025-01-05T00:00:00Z",
    endDate: "2025-01-12T00:00:00Z",
    problems: [
      { id: "1a", label: "A", title: "Binary Cascade", difficulty: "Easy", topics: ["Arrays", "Math"], solvedCount: 154, totalAttempts: 180, status: "solved", points: 500 },
      { id: "1b", label: "B", title: "Two Sum Protocol", difficulty: "Easy", topics: ["Hash Table"], solvedCount: 142, totalAttempts: 210, status: "solved", points: 1000 },
      { id: "1c", label: "C", title: "String Compression", difficulty: "Medium", topics: ["Strings", "Two Pointers"], solvedCount: 98, totalAttempts: 150, status: "solved", points: 1500 },
      { id: "1d", label: "D", title: "Matrix Traversal", difficulty: "Medium", topics: ["Matrix", "DFS"], solvedCount: 45, totalAttempts: 110, status: "attempted", points: 2000 },
      { id: "1e", label: "E", title: "Subarray Maximum", difficulty: "Hard", topics: ["Prefix Sum", "DP"], solvedCount: 12, totalAttempts: 80, status: "untouched", points: 3000 },
    ]
  },
  {
    id: 2,
    name: "Week 2",
    status: "completed",
    startDate: "2025-01-12T00:00:00Z",
    endDate: "2025-01-19T00:00:00Z",
    problems: [
      { id: "2a", label: "A", title: "Linked List Reversal", difficulty: "Easy", topics: ["Linked List"], solvedCount: 140, totalAttempts: 160, status: "solved", points: 500 },
      { id: "2b", label: "B", title: "Cycle Detection", difficulty: "Medium", topics: ["Linked List", "Two Pointers"], solvedCount: 120, totalAttempts: 145, status: "solved", points: 1000 },
      { id: "2c", label: "C", title: "LRU Cache Mechanism", difficulty: "Medium", topics: ["Design", "Hash Table"], solvedCount: 85, totalAttempts: 130, status: "solved", points: 1500 },
      { id: "2d", label: "D", title: "Merge K Sorted Lists", difficulty: "Hard", topics: ["Heap", "Divide and Conquer"], solvedCount: 30, totalAttempts: 95, status: "untouched", points: 2000 },
      { id: "2e", label: "E", title: "Reverse Nodes in k-Group", difficulty: "Expert", topics: ["Linked List"], solvedCount: 5, totalAttempts: 50, status: "untouched", points: 3000 },
    ]
  },
  {
    id: 3,
    name: "Week 3",
    status: "completed",
    startDate: "2025-01-19T00:00:00Z",
    endDate: "2025-01-26T00:00:00Z",
    problems: [
      { id: "3a", label: "A", title: "Tree Inversion", difficulty: "Easy", topics: ["Tree", "DFS"], solvedCount: 130, totalAttempts: 140, status: "solved", points: 500 },
      { id: "3b", label: "B", title: "Level Order Traversal", difficulty: "Medium", topics: ["Tree", "BFS"], solvedCount: 110, totalAttempts: 125, status: "solved", points: 1000 },
      { id: "3c", label: "C", title: "Lowest Common Ancestor", difficulty: "Medium", topics: ["Tree"], solvedCount: 90, totalAttempts: 115, status: "attempted", points: 1500 },
      { id: "3d", label: "D", title: "Binary Tree Maximum Path", difficulty: "Hard", topics: ["Tree", "DP"], solvedCount: 25, totalAttempts: 70, status: "untouched", points: 2000 },
      { id: "3e", label: "E", title: "Serialize/Deserialize", difficulty: "Expert", topics: ["Tree", "String"], solvedCount: 8, totalAttempts: 40, status: "untouched", points: 3000 },
    ]
  },
  {
    id: 4,
    name: "Week 4",
    status: "completed",
    startDate: "2025-01-26T00:00:00Z",
    endDate: "2025-02-02T00:00:00Z",
    problems: [
      { id: "4a", label: "A", title: "Number of Islands", difficulty: "Medium", topics: ["Graph", "BFS"], solvedCount: 105, totalAttempts: 130, status: "solved", points: 1000 },
      { id: "4b", label: "B", title: "Course Schedule", difficulty: "Medium", topics: ["Graph", "Topological Sort"], solvedCount: 80, totalAttempts: 110, status: "solved", points: 1500 },
      { id: "4c", label: "C", title: "Network Delay Time", difficulty: "Medium", topics: ["Graph", "Dijkstra"], solvedCount: 65, totalAttempts: 90, status: "attempted", points: 1500 },
      { id: "4d", label: "D", title: "Word Ladder", difficulty: "Hard", topics: ["Graph", "BFS"], solvedCount: 20, totalAttempts: 65, status: "untouched", points: 2000 },
      { id: "4e", label: "E", title: "Alien Dictionary", difficulty: "Expert", topics: ["Graph", "Topological Sort"], solvedCount: 3, totalAttempts: 25, status: "untouched", points: 3000 },
    ]
  },
  {
    id: 5,
    name: "Week 5",
    status: "active",
    startDate: "2025-02-02T00:00:00Z",
    endDate: "2025-02-09T00:00:00Z",
    problems: [
      { id: "5a", label: "A", title: "Climbing Stairs", difficulty: "Easy", topics: ["DP"], solvedCount: 45, totalAttempts: 50, status: "solved", points: 500 },
      { id: "5b", label: "B", title: "Coin Change", difficulty: "Medium", topics: ["DP"], solvedCount: 20, totalAttempts: 40, status: "attempted", points: 1000 },
      { id: "5c", label: "C", title: "Longest Increasing Subsequence", difficulty: "Medium", topics: ["DP", "Binary Search"], solvedCount: 15, totalAttempts: 35, status: "untouched", points: 1500 },
      { id: "5d", label: "D", title: "Edit Distance", difficulty: "Hard", topics: ["DP", "Strings"], solvedCount: 5, totalAttempts: 20, status: "untouched", points: 2000 },
      { id: "5e", label: "E", title: "Burst Balloons", difficulty: "Expert", topics: ["DP", "Divide and Conquer"], solvedCount: 0, totalAttempts: 5, status: "untouched", points: 3000 },
    ]
  },
  {
    id: 6,
    name: "Week 6",
    status: "locked",
    startDate: "2025-02-09T00:00:00Z",
    endDate: "2025-02-16T00:00:00Z",
    problems: [
      { id: "6a", label: "A", title: "Encrypted Protocol", difficulty: "Easy", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 500 },
      { id: "6b", label: "B", title: "Encrypted Protocol", difficulty: "Medium", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 1000 },
      { id: "6c", label: "C", title: "Encrypted Protocol", difficulty: "Medium", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 1500 },
      { id: "6d", label: "D", title: "Encrypted Protocol", difficulty: "Hard", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 2000 },
      { id: "6e", label: "E", title: "Encrypted Protocol", difficulty: "Expert", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 3000 },
    ]
  },
  {
    id: 7,
    name: "Week 7",
    status: "locked",
    startDate: "2025-02-16T00:00:00Z",
    endDate: "2025-02-23T00:00:00Z",
    problems: [
      { id: "7a", label: "A", title: "Encrypted Protocol", difficulty: "Easy", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 500 },
      { id: "7b", label: "B", title: "Encrypted Protocol", difficulty: "Medium", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 1000 },
      { id: "7c", label: "C", title: "Encrypted Protocol", difficulty: "Medium", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 1500 },
      { id: "7d", label: "D", title: "Encrypted Protocol", difficulty: "Hard", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 2000 },
      { id: "7e", label: "E", title: "Encrypted Protocol", difficulty: "Expert", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 3000 },
    ]
  },
  {
    id: 8,
    name: "Week 8",
    status: "locked",
    startDate: "2025-02-23T00:00:00Z",
    endDate: "2025-03-02T00:00:00Z",
    problems: [
      { id: "8a", label: "A", title: "Encrypted Protocol", difficulty: "Easy", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 500 },
      { id: "8b", label: "B", title: "Encrypted Protocol", difficulty: "Medium", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 1000 },
      { id: "8c", label: "C", title: "Encrypted Protocol", difficulty: "Medium", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 1500 },
      { id: "8d", label: "D", title: "Encrypted Protocol", difficulty: "Hard", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 2000 },
      { id: "8e", label: "E", title: "Encrypted Protocol", difficulty: "Expert", topics: ["Unknown"], solvedCount: 0, totalAttempts: 0, status: "locked", points: 3000 },
    ]
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, username: "aditya_coder", score: 28500, problemsSolved: 19, totalProblems: 25, trend: "stable", lastActive: "2 mins ago" },
  { rank: 2, username: "rahul_dev", score: 27000, problemsSolved: 18, totalProblems: 25, trend: "up", lastActive: "10 mins ago" },
  { rank: 3, username: "sneha_codes", score: 26500, problemsSolved: 17, totalProblems: 25, trend: "up", lastActive: "1 hr ago" },
  { rank: 4, username: "vishal123", score: 25000, problemsSolved: 16, totalProblems: 25, trend: "down", lastActive: "3 hrs ago" },
  { rank: 5, username: "karan_algo", score: 24500, problemsSolved: 16, totalProblems: 25, trend: "stable", lastActive: "5 hrs ago" },
  { rank: 6, username: "priya_py", score: 23000, problemsSolved: 15, totalProblems: 25, trend: "up", lastActive: "2 mins ago" },
  { rank: 7, username: "rohit_cpp", score: 22000, problemsSolved: 14, totalProblems: 25, trend: "down", lastActive: "1 day ago" },
  { rank: 8, username: "neha_tech", score: 21500, problemsSolved: 14, totalProblems: 25, trend: "up", lastActive: "4 hrs ago" },
  { rank: 9, username: "amit_code", score: 20000, problemsSolved: 13, totalProblems: 25, trend: "stable", lastActive: "5 mins ago" },
  { rank: 10, username: "pooja_dev", score: 19500, problemsSolved: 13, totalProblems: 25, trend: "up", lastActive: "1 hr ago" },
];

export const mockActivity: ActivityFeedItem[] = [
  { id: "a1", username: "aditya_coder", action: "solved", problem: "Climbing Stairs", week: "Week 5", timestamp: "2 mins ago" },
  { id: "a2", username: "priya_py", action: "attempted", problem: "Coin Change", week: "Week 5", timestamp: "10 mins ago" },
  { id: "a3", username: "rahul_dev", action: "solved", problem: "Alien Dictionary", week: "Week 4", timestamp: "1 hr ago" },
  { id: "a4", username: "sneha_codes", action: "solved", problem: "Word Ladder", week: "Week 4", timestamp: "2 hrs ago" },
  { id: "a5", username: "amit_code", action: "solved", problem: "Number of Islands", week: "Week 4", timestamp: "3 hrs ago" },
];

export interface UniverseConfig {
  earthId: string;
  name: string;
  description: string;
  colors: {
    bg: string;
    primary: string;
    secondary: string;
    glow: string;
    gradient: string;
  };
  particleStyle: 'glitch' | 'watercolor' | 'classic' | 'inverse' | 'holographic' | 'mandala' | 'punk' | 'noir';
  particleColors: string[];
  backgroundImage?: string;
}

export const UNIVERSES: UniverseConfig[] = [
  {
    earthId: "EARTH-1610",
    name: "Miles Morales",
    description: "A fractured neon cityscape where dimensions collide",
    colors: { bg: "#1a0a2e", primary: "#ff1744", secondary: "#00e5ff", glow: "#ff1744", gradient: "linear-gradient(to bottom, #1a0a2e 0%, #2a0b3a 100%)" },
    particleStyle: "glitch",
    particleColors: ["#ff1744", "#00e5ff", "#ffffff", "#8800ff"],
    backgroundImage: "/images/universes/earth-1610.jpg"
  },
  {
    earthId: "EARTH-65",
    name: "Gwen Stacy",
    description: "A pastel watercolor dimension in constant flux",
    colors: { bg: "#1a0e2e", primary: "#e91e90", secondary: "#00bcd4", glow: "#e91e90", gradient: "linear-gradient(to bottom, #1a0e2e 0%, #2e1a3a 100%)" },
    particleStyle: "watercolor",
    particleColors: ["#e91e90", "#00bcd4", "#9c27b0", "#ffffff"],
    backgroundImage: "/images/universes/earth-65.jpg"
  },
  {
    earthId: "EARTH-616",
    name: "Peter B. Parker",
    description: "The original. Warm sunsets over a well-worn city",
    colors: { bg: "#0d1b3e", primary: "#d32f2f", secondary: "#ffb300", glow: "#ffb300", gradient: "linear-gradient(to bottom, #0d1b3e 0%, #1a2a5a 100%)" },
    particleStyle: "classic",
    particleColors: ["#ffb300", "#ffffff", "#ff8f00"],
    backgroundImage: "/images/universes/earth-616.jpg"
  },
  {
    earthId: "EARTH-42",
    name: "The Prowler",
    description: "A world without hope. Everything inverted",
    colors: { bg: "#050505", primary: "#ffd740", secondary: "#b71c1c", glow: "#b71c1c", gradient: "linear-gradient(to bottom, #050505 0%, #1a0a0a 100%)" },
    particleStyle: "inverse",
    particleColors: ["#ffd740", "#b71c1c", "#ff8f00"],
    backgroundImage: "/images/universes/earth-42.jpg"
  },
  {
    earthId: "EARTH-928",
    name: "Miguel O'Hara",
    description: "High-tech futurescape. The Spider-Society's HQ",
    colors: { bg: "#0a1628", primary: "#ff6d00", secondary: "#00bfa5", glow: "#00bfa5", gradient: "linear-gradient(to bottom, #0a1628 0%, #0d2238 100%)" },
    particleStyle: "holographic",
    particleColors: ["#00bfa5", "#ff6d00", "#00e5ff"],
    backgroundImage: "/images/universes/earth-928.jpg"
  },
  {
    earthId: "EARTH-50101",
    name: "Pavitr Prabhakar",
    description: "Vibrant Mumbattan. Colors that never rest",
    colors: { bg: "#1a0a28", primary: "#ff9100", secondary: "#d500f9", glow: "#d500f9", gradient: "linear-gradient(to bottom, #1a0a28 0%, #2a0a38 100%)" },
    particleStyle: "mandala",
    particleColors: ["#ff9100", "#d500f9", "#00c9a7", "#ffff00"],
    backgroundImage: "/images/universes/earth-50101.jpg"
  },
  {
    earthId: "EARTH-138",
    name: "Hobie Brown",
    description: "Punk rock anarchy. Nothing is clean",
    colors: { bg: "#1a0a0a", primary: "#ff1744", secondary: "#ffea00", glow: "#ff1744", gradient: "linear-gradient(to bottom, #1a0a0a 0%, #2a0a0a 100%)" },
    particleStyle: "punk",
    particleColors: ["#ff1744", "#ffea00", "#ffffff"],
    backgroundImage: "/images/universes/earth-138.jpg"
  },
  {
    earthId: "EARTH-90214",
    name: "Spider-Noir",
    description: "Rain-soaked 1930s. Shadows have shadows",
    colors: { bg: "#111111", primary: "#8a8a8a", secondary: "#d4a574", glow: "#8a8a8a", gradient: "linear-gradient(to bottom, #111111 0%, #222222 100%)" },
    particleStyle: "noir",
    particleColors: ["#8a8a8a", "#d4a574", "#ffffff"],
    backgroundImage: "/images/universes/earth-90214.jpg"
  }
];
