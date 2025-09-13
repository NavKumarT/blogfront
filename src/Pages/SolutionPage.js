import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';

const SolutionPage = () => {
  const { problemSlug } = useParams();
  const navigate = useNavigate();

  // Mock solution data - in a real app, this would come from an API
  const solutions = {
    'contains-duplicate': {
      title: 'Contains Duplicate',
      difficulty: 'Easy',
      problemUrl: 'https://leetcode.com/problems/contains-duplicate/',
      solutions: {
        python: {
          language: 'Python',
          code: `def containsDuplicate(nums):
    return len(nums) != len(set(nums))

# Alternative approach
def containsDuplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
          explanation: 'Use a set to track seen numbers. If we encounter a number we\'ve seen before, return True.'
        },
        javascript: {
          language: 'JavaScript',
          code: `function containsDuplicate(nums) {
    return new Set(nums).size !== nums.length;
}

// Alternative approach
function containsDuplicate(nums) {
    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) {
            return true;
        }
        seen.add(num);
    }
    return false;
}`,
          explanation: 'Use a Set to track seen numbers. If the Set size is different from array length, there are duplicates.'
        },
        java: {
          language: 'Java',
          code: `public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int num : nums) {
        if (seen.contains(num)) {
            return true;
        }
        seen.add(num);
    }
    return false;
}`,
          explanation: 'Use a HashSet to track seen numbers. If we find a duplicate, return true immediately.'
        },
        cpp: {
          language: 'C++',
          code: `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for (int num : nums) {
        if (seen.find(num) != seen.end()) {
            return true;
        }
        seen.insert(num);
    }
    return false;
}`,
          explanation: 'Use an unordered_set to track seen numbers. Check if number exists before inserting.'
        }
      }
    },
    'two-sum': {
      title: 'Two Sum',
      difficulty: 'Easy',
      problemUrl: 'https://leetcode.com/problems/two-sum/',
      solutions: {
        python: {
          language: 'Python',
          code: `def twoSum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`,
          explanation: 'Use a hash map to store numbers and their indices. For each number, check if its complement exists.'
        },
        javascript: {
          language: 'JavaScript',
          code: `function twoSum(nums, target) {
    const numMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (numMap.has(complement)) {
            return [numMap.get(complement), i];
        }
        numMap.set(nums[i], i);
    }
    return [];
}`,
          explanation: 'Use a Map to store numbers and their indices. Check for complement on each iteration.'
        },
        java: {
          language: 'Java',
          code: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> numMap = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (numMap.containsKey(complement)) {
            return new int[]{numMap.get(complement), i};
        }
        numMap.put(nums[i], i);
    }
    return new int[]{};
}`,
          explanation: 'Use a HashMap to store numbers and their indices. Return indices when complement is found.'
        },
        cpp: {
          language: 'C++',
          code: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> numMap;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (numMap.find(complement) != numMap.end()) {
            return {numMap[complement], i};
        }
        numMap[nums[i]] = i;
    }
    return {};
}`,
          explanation: 'Use an unordered_map to store numbers and their indices. Return vector of indices when solution is found.'
        }
      }
    }
  };

  const problemData = solutions[problemSlug];

  if (!problemData) {
    return (
      <div className="min-h-screen bg-[#fcf5ea]">
        <NavBar />
        <main className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Solution Not Found</h1>
              <p className="text-gray-600 mb-6">The solution for this problem is not available yet.</p>
              <button
                onClick={() => navigate('/neetcode')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
              >
                Back to NeetCode Tracker
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcf5ea]">
      <NavBar />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate('/neetcode')}
              className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors duration-200 mb-4"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to NeetCode Tracker
            </button>
            
            <div className="flex items-center gap-4 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{problemData.title}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                problemData.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                problemData.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {problemData.difficulty}
              </span>
            </div>
            
            <a
              href={problemData.problemUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View on LeetCode
            </a>
          </div>

          {/* Solutions */}
          <div className="grid gap-6">
            {Object.entries(problemData.solutions).map(([lang, solution]) => (
              <div key={lang} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">{solution.language} Solution</h2>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Explanation:</h3>
                    <p className="text-gray-600">{solution.explanation}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Code:</h3>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                      <code className="text-sm">{solution.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SolutionPage;
