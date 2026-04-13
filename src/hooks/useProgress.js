import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ficard_progress';

const defaultProgress = {
  visitedTopics: [],
  completedProblems: [],
  bookmarkedProblems: [],
  lastVisited: '/',
};

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress:', e);
    }
  }, [progress]);

  const visitTopic = useCallback((topicId) => {
    setProgress(prev => ({
      ...prev,
      visitedTopics: prev.visitedTopics.includes(topicId)
        ? prev.visitedTopics
        : [...prev.visitedTopics, topicId],
    }));
  }, []);

  const toggleProblem = useCallback((problemId) => {
    setProgress(prev => ({
      ...prev,
      completedProblems: prev.completedProblems.includes(problemId)
        ? prev.completedProblems.filter(id => id !== problemId)
        : [...prev.completedProblems, problemId],
    }));
  }, []);

  const toggleBookmark = useCallback((problemId) => {
    setProgress(prev => ({
      ...prev,
      bookmarkedProblems: prev.bookmarkedProblems.includes(problemId)
        ? prev.bookmarkedProblems.filter(id => id !== problemId)
        : [...prev.bookmarkedProblems, problemId],
    }));
  }, []);

  const setLastVisited = useCallback((path) => {
    setProgress(prev => ({ ...prev, lastVisited: path }));
  }, []);

  return {
    progress,
    visitTopic,
    toggleProblem,
    toggleBookmark,
    setLastVisited,
    isProblemCompleted: (id) => progress.completedProblems.includes(id),
    isProblemBookmarked: (id) => progress.bookmarkedProblems.includes(id),
    isTopicVisited: (id) => progress.visitedTopics.includes(id),
  };
}
