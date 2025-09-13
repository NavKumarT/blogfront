import { useState, useEffect } from 'react';

// LeetCode API functions
const fetchLeetCodeUserData = async (username) => {
  try {
    const response = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
    if (!response.ok) throw new Error('User not found');
    return await response.json();
  } catch (error) {
    console.error('Error fetching LeetCode data:', error);
    return null;
  }
};

const fetchDailyProblem = async () => {
  try {
    // Use a more reliable API endpoint
    const response = await fetch('https://leetcode-api-faisalshohag.vercel.app/daily');
    
    if (!response.ok) {
      throw new Error('Failed to fetch daily problem');
    }

    const data = await response.json();
    
    // Transform the data to match our expected format
    if (data && data.question) {
      return {
        date: new Date().toISOString().split('T')[0],
        link: `https://leetcode.com/problems/${data.question.titleSlug}/`,
        question: {
          title: data.question.title,
          titleSlug: data.question.titleSlug,
          difficulty: data.question.difficulty,
          acRate: data.question.acRate,
          topicTags: data.question.topicTags || []
        }
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching daily problem:', error);
    // Return a fallback daily problem
    return {
      date: new Date().toISOString().split('T')[0],
      link: "https://leetcode.com/problems/two-sum/",
      question: {
        title: "Two Sum",
        titleSlug: "two-sum",
        difficulty: "Easy",
        acRate: 45.5,
        topicTags: [{ name: "Array" }, { name: "Hash Table" }]
      }
    };
  }
};

// NeetCode 250 Problems Data
const neetCodeProblems = [
  // Arrays & Hashing
  {
    id: 1,
    title: "Contains Duplicate",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/",
    pattern: "Hash Set",
    solutionUrl: "/solutions/contains-duplicate",
    youtubeUrl: "https://youtube.com/watch?v=3OamzN90kPg"
  },
  {
    id: 2,
    title: "Valid Anagram",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/valid-anagram/",
    pattern: "Hash Map",
    solutionUrl: "/solutions/valid-anagram",
    youtubeUrl: "https://youtube.com/watch?v=9UtInBqnCgA"
  },
  {
    id: 3,
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/two-sum/",
    pattern: "Hash Map",
    solutionUrl: "/solutions/two-sum",
    youtubeUrl: "https://youtube.com/watch?v=KLlXCFG5TnA"
  },
  {
    id: 4,
    title: "Group Anagrams",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/group-anagrams/",
    pattern: "Hash Map"
  },
  {
    id: 5,
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/top-k-frequent-elements/",
    pattern: "Heap"
  },
  {
    id: 6,
    title: "Product of Array Except Self",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/product-of-array-except-self/",
    pattern: "Prefix Sum"
  },
  {
    id: 7,
    title: "Valid Sudoku",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/valid-sudoku/",
    pattern: "Hash Set"
  },
  {
    id: 8,
    title: "Encode and Decode Strings",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/encode-and-decode-strings/",
    pattern: "String"
  },
  {
    id: 9,
    title: "Longest Consecutive Sequence",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/longest-consecutive-sequence/",
    pattern: "Hash Set"
  },

  // Two Pointers
  {
    id: 10,
    title: "Valid Palindrome",
    difficulty: "Easy",
    category: "Two Pointers",
    leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/",
    pattern: "Two Pointers"
  },
  {
    id: 11,
    title: "Two Sum II - Input Array Is Sorted",
    difficulty: "Medium",
    category: "Two Pointers",
    leetcodeUrl: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    pattern: "Two Pointers"
  },
  {
    id: 12,
    title: "3Sum",
    difficulty: "Medium",
    category: "Two Pointers",
    leetcodeUrl: "https://leetcode.com/problems/3sum/",
    pattern: "Two Pointers"
  },
  {
    id: 13,
    title: "Container With Most Water",
    difficulty: "Medium",
    category: "Two Pointers",
    leetcodeUrl: "https://leetcode.com/problems/container-with-most-water/",
    pattern: "Two Pointers"
  },
  {
    id: 14,
    title: "Trapping Rain Water",
    difficulty: "Hard",
    category: "Two Pointers",
    leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/",
    pattern: "Two Pointers"
  },

  // Sliding Window
  {
    id: 15,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    category: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    pattern: "Sliding Window"
  },
  {
    id: 16,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    pattern: "Sliding Window"
  },
  {
    id: 17,
    title: "Longest Repeating Character Replacement",
    difficulty: "Medium",
    category: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    pattern: "Sliding Window"
  },
  {
    id: 18,
    title: "Permutation in String",
    difficulty: "Medium",
    category: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/permutation-in-string/",
    pattern: "Sliding Window"
  },
  {
    id: 19,
    title: "Minimum Window Substring",
    difficulty: "Hard",
    category: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/",
    pattern: "Sliding Window"
  },
  {
    id: 20,
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    category: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/sliding-window-maximum/",
    pattern: "Sliding Window"
  },

  // Stack
  {
    id: 21,
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/",
    pattern: "Stack"
  },
  {
    id: 22,
    title: "Min Stack",
    difficulty: "Medium",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/min-stack/",
    pattern: "Stack"
  },
  {
    id: 23,
    title: "Evaluate Reverse Polish Notation",
    difficulty: "Medium",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    pattern: "Stack"
  },
  {
    id: 24,
    title: "Generate Parentheses",
    difficulty: "Medium",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/generate-parentheses/",
    pattern: "Backtracking"
  },
  {
    id: 25,
    title: "Daily Temperatures",
    difficulty: "Medium",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/daily-temperatures/",
    pattern: "Monotonic Stack"
  },
  {
    id: 26,
    title: "Car Fleet",
    difficulty: "Medium",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/car-fleet/",
    pattern: "Stack"
  },
  {
    id: 27,
    title: "Largest Rectangle in Histogram",
    difficulty: "Hard",
    category: "Stack",
    leetcodeUrl: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    pattern: "Monotonic Stack"
  },

  // Binary Search
  {
    id: 28,
    title: "Binary Search",
    difficulty: "Easy",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/binary-search/",
    pattern: "Binary Search"
  },
  {
    id: 29,
    title: "Search a 2D Matrix",
    difficulty: "Medium",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/search-a-2d-matrix/",
    pattern: "Binary Search"
  },
  {
    id: 30,
    title: "Koko Eating Bananas",
    difficulty: "Medium",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/koko-eating-bananas/",
    pattern: "Binary Search"
  },
  {
    id: 31,
    title: "Find Minimum in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    pattern: "Binary Search"
  },
  {
    id: 32,
    title: "Search in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    pattern: "Binary Search"
  },
  {
    id: 33,
    title: "Time Based Key-Value Store",
    difficulty: "Medium",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/time-based-key-value-store/",
    pattern: "Binary Search"
  },
  {
    id: 34,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    category: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    pattern: "Binary Search"
  },

  // Linked List
  {
    id: 35,
    title: "Reverse Linked List",
    difficulty: "Easy",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/",
    pattern: "Linked List"
  },
  {
    id: 36,
    title: "Linked List Cycle",
    difficulty: "Easy",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/",
    pattern: "Fast & Slow Pointers"
  },
  {
    id: 37,
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/",
    pattern: "Linked List"
  },
  {
    id: 38,
    title: "Remove Nth Node From End of List",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    pattern: "Fast & Slow Pointers"
  },
  {
    id: 39,
    title: "Reorder List",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/reorder-list/",
    pattern: "Linked List"
  },
  {
    id: 40,
    title: "Copy List with Random Pointer",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/copy-list-with-random-pointer/",
    pattern: "Linked List"
  },
  {
    id: 41,
    title: "Add Two Numbers",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/add-two-numbers/",
    pattern: "Linked List"
  },
  {
    id: 42,
    title: "Linked List Cycle II",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle-ii/",
    pattern: "Fast & Slow Pointers"
  },
  {
    id: 43,
    title: "Find the Duplicate Number",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/find-the-duplicate-number/",
    pattern: "Fast & Slow Pointers"
  },
  {
    id: 44,
    title: "LRU Cache",
    difficulty: "Medium",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/lru-cache/",
    pattern: "Linked List"
  },
  {
    id: 45,
    title: "Merge k Sorted Lists",
    difficulty: "Hard",
    category: "Linked List",
    leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/",
    pattern: "Heap"
  },

  // Trees
  {
    id: 46,
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    category: "Trees",
    leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    pattern: "Tree"
  },
  {
    id: 47,
    title: "Same Tree",
    difficulty: "Easy",
    category: "Trees",
    leetcodeUrl: "https://leetcode.com/problems/same-tree/",
    pattern: "Tree"
  },
  {
    id: 48,
    title: "Invert Binary Tree",
    difficulty: "Easy",
    category: "Trees",
    leetcodeUrl: "https://leetcode.com/problems/invert-binary-tree/",
    pattern: "Tree"
  },
  {
    id: 49,
    title: "Binary Tree Maximum Path Sum",
    difficulty: "Hard",
    category: "Trees",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    pattern: "Tree"
  },
  {
    id: 50,
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    category: "Trees",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    pattern: "Tree"
  }
];

const NeetCodeTracker = () => {
  const [problems, setProblems] = useState(neetCodeProblems);
  const [filteredProblems, setFilteredProblems] = useState(neetCodeProblems);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [starredProblems, setStarredProblems] = useState(new Set());
  const [completedProblems, setCompletedProblems] = useState(new Set());
  const [expandedCategories, setExpandedCategories] = useState(new Set());
  const [leetcodeUsername, setLeetcodeUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [dailyProblem, setDailyProblem] = useState(null);
  const [showUserInput, setShowUserInput] = useState(false);
  const [loadingUserData, setLoadingUserData] = useState(false);

  // Get unique categories
  const categories = ['All', ...new Set(problems.map(p => p.category))];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
  
  // Group problems by category for accordion
  const problemsByCategory = problems.reduce((acc, problem) => {
    if (!acc[problem.category]) {
      acc[problem.category] = [];
    }
    acc[problem.category].push(problem);
    return acc;
  }, {});

  // Load saved data from localStorage
  useEffect(() => {
    const savedStarred = localStorage.getItem('neetcode-starred');
    const savedCompleted = localStorage.getItem('neetcode-completed');
    const savedExpanded = localStorage.getItem('neetcode-expanded');
    const savedUsername = localStorage.getItem('leetcode-username');
    
    if (savedStarred) {
      setStarredProblems(new Set(JSON.parse(savedStarred)));
    }
    if (savedCompleted) {
      setCompletedProblems(new Set(JSON.parse(savedCompleted)));
    }
    if (savedExpanded) {
      setExpandedCategories(new Set(JSON.parse(savedExpanded)));
    }
    if (savedUsername) {
      setLeetcodeUsername(savedUsername);
      fetchUserData(savedUsername);
    }
    
    // Fetch daily problem
    fetchDailyProblem().then(setDailyProblem);
  }, []);

  // Save to localStorage when starred or completed changes
  useEffect(() => {
    localStorage.setItem('neetcode-starred', JSON.stringify([...starredProblems]));
  }, [starredProblems]);

  useEffect(() => {
    localStorage.setItem('neetcode-completed', JSON.stringify([...completedProblems]));
  }, [completedProblems]);
  
  useEffect(() => {
    localStorage.setItem('neetcode-expanded', JSON.stringify([...expandedCategories]));
  }, [expandedCategories]);
  
  useEffect(() => {
    localStorage.setItem('leetcode-username', leetcodeUsername);
  }, [leetcodeUsername]);

  // Filter problems based on search, category, and difficulty
  useEffect(() => {
    let filtered = problems;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedDifficulty !== 'All') {
      filtered = filtered.filter(p => p.difficulty === selectedDifficulty);
    }

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.pattern.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProblems(filtered);
  }, [problems, selectedCategory, selectedDifficulty, searchQuery]);

  const toggleStar = (problemId) => {
    setStarredProblems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(problemId)) {
        newSet.delete(problemId);
      } else {
        newSet.add(problemId);
      }
      return newSet;
    });
  };

  const toggleCompleted = (problemId) => {
    setCompletedProblems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(problemId)) {
        newSet.delete(problemId);
      } else {
        newSet.add(problemId);
      }
      return newSet;
    });
  };
  
  const toggleCategory = (category) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };
  
  const fetchUserData = async (username) => {
    if (!username) return;
    setLoadingUserData(true);
    const data = await fetchLeetCodeUserData(username);
    setUserData(data);
    setLoadingUserData(false);
  };
  
  const handleUsernameSubmit = (e) => {
    e.preventDefault();
    if (leetcodeUsername.trim()) {
      fetchUserData(leetcodeUsername.trim());
    }
  };
  
  const openLeetCodeProblem = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgressStats = () => {
    const total = problems.length;
    const completed = completedProblems.size;
    const starred = starredProblems.size;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, starred, progress };
  };

  const stats = getProgressStats();

  return (
    <div className="min-h-screen bg-[#fcf5ea] text-gray-800 antialiased">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                NeetCode 250 Tracker
              </h1>
              <p className="text-lg text-gray-600">
                Master the most important coding interview questions
              </p>
            </div>
            
            {/* Daily Problem Card */}
            {dailyProblem && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-4 min-w-[300px]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-orange-700 uppercase tracking-wide">Daily Challenge</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{dailyProblem.question?.title}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    dailyProblem.question?.difficulty === 'Easy' ? 'text-green-600 bg-green-100' :
                    dailyProblem.question?.difficulty === 'Medium' ? 'text-yellow-600 bg-yellow-100' :
                    'text-red-600 bg-red-100'
                  }`}>
                    {dailyProblem.question?.difficulty}
                  </span>
                  <span className="text-xs text-gray-500">
                    {Math.round(dailyProblem.question?.acRate || 0)}% acceptance
                  </span>
                </div>
                <button
                  onClick={() => openLeetCodeProblem(`https://leetcode.com${dailyProblem.link}`)}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200"
                >
                  Solve Daily Challenge
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Problems</p>
                <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Completed</p>
                <p className="text-3xl font-bold text-green-900">{stats.completed}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Starred</p>
                <p className="text-3xl font-bold text-yellow-900">{stats.starred}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Progress</p>
                <p className="text-3xl font-bold text-purple-900">{stats.progress}%</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* LeetCode User Data */}
        {userData && (
          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Your LeetCode Profile</h3>
              <button
                onClick={() => setUserData(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{userData.totalSolved}</div>
                <div className="text-sm text-gray-600">Problems Solved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{userData.easySolved}</div>
                <div className="text-sm text-gray-600">Easy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{userData.mediumSolved}</div>
                <div className="text-sm text-gray-600">Medium</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{userData.hardSolved}</div>
                <div className="text-sm text-gray-600">Hard</div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <span className="text-sm text-gray-600">Rank: #{userData.ranking?.toLocaleString() || 'N/A'}</span>
            </div>
          </div>
        )}

        {/* LeetCode Username Input */}
        {!userData && (
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Connect Your LeetCode Profile</h3>
              <button
                onClick={() => setShowUserInput(!showUserInput)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                {showUserInput ? 'Cancel' : 'Add Username'}
              </button>
            </div>
            {showUserInput && (
              <form onSubmit={handleUsernameSubmit} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter your LeetCode username"
                  value={leetcodeUsername}
                  onChange={(e) => setLeetcodeUsername(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={loadingUserData}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-50"
                >
                  {loadingUserData ? 'Loading...' : 'Connect'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Filters */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search problems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                Showing {filteredProblems.length} of {problems.length} problems
              </div>
            </div>
          </div>
        </div>

        {/* Problems List with Accordions */}
        <div className="space-y-3">
          {Object.entries(problemsByCategory).map(([category, categoryProblems]) => {
            const isExpanded = expandedCategories.has(category);
            const categoryStats = {
              total: categoryProblems.length,
              completed: categoryProblems.filter(p => completedProblems.has(p.id)).length,
              starred: categoryProblems.filter(p => starredProblems.has(p.id)).length
            };
            
            return (
              <div key={category} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category)}
                  className="w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 rounded-t-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <svg 
                          className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{categoryStats.completed}/{categoryStats.total} completed</span>
                        <span>•</span>
                        <span>{categoryStats.starred} starred</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(categoryStats.completed / categoryStats.total) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {Math.round((categoryStats.completed / categoryStats.total) * 100)}%
                      </span>
                    </div>
                  </div>
                </button>

                {/* Category Problems */}
                {isExpanded && (
                  <div className="border-t border-gray-200">
                    {categoryProblems.map((problem) => (
                      <div
                        key={problem.id}
                        className={`border-b border-gray-100 dark:border-gray-700 last:border-b-0 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 cursor-pointer ${
                          completedProblems.has(problem.id) ? 'bg-green-50 dark:bg-green-900/20' : ''
                        }`}
                        onClick={() => openLeetCodeProblem(problem.leetcodeUrl)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-600 w-8">
                                {problem.id}
                              </span>
                              <h4 className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200">
                                {problem.title}
                              </h4>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                              {problem.difficulty}
                            </span>
                            <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                              {problem.pattern}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Star Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleStar(problem.id);
                              }}
                              className={`p-1.5 rounded transition-colors duration-200 ${
                                starredProblems.has(problem.id)
                                  ? 'text-yellow-500 bg-yellow-100'
                                  : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                              }`}
                            >
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                              </svg>
                            </button>

                            {/* Complete Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCompleted(problem.id);
                              }}
                              className={`p-1.5 rounded transition-colors duration-200 ${
                                completedProblems.has(problem.id)
                                  ? 'text-green-500 bg-green-100'
                                  : 'text-gray-400 hover:text-green-500 hover:bg-green-50'
                              }`}
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </button>

                            {/* Solution Button */}
                            {problem.solutionUrl && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(problem.solutionUrl, '_blank', 'noopener,noreferrer');
                                }}
                                className="p-1.5 text-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors duration-200"
                                title="View Solutions"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              </button>
                            )}

                            {/* YouTube Button */}
                            {problem.youtubeUrl && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(problem.youtubeUrl, '_blank', 'noopener,noreferrer');
                                }}
                                className="p-1.5 text-red-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors duration-200"
                                title="Watch Video"
                              >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                </svg>
                              </button>
                            )}

                            {/* LeetCode Link */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openLeetCodeProblem(problem.leetcodeUrl);
                              }}
                              className="p-1.5 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded transition-colors duration-200"
                              title="Open in LeetCode"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredProblems.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 6.291A7.962 7.962 0 0012 5c-2.34 0-4.29 1.009-5.824 2.709" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No problems found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NeetCodeTracker;
