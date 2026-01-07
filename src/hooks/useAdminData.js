import { useState, useEffect, useCallback } from 'react';
import { api } from '../service/api';

export const useAdminData = (currentView, userRole) => {
  const [statistics, setStatistics] = useState(null);
  const [flaggedActivities, setFlaggedActivities] = useState([]);
  const [results, setResults] = useState(null);

  const loadAdminData = useCallback(async () => {
    try {
      const [statsData, flaggedData, resultsData] = await Promise.all([
        api.getStatistics(),
        api.getFlaggedActivities(),
        api.getResults(),
      ]);

      setStatistics(statsData);
      setFlaggedActivities(flaggedData.flagged_activities);
      setResults(resultsData);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    }
  }, []);

  useEffect(() => {
    if (currentView !== 'dashboard' || userRole !== 'admin') return;

    let isMounted = true;

    const fetchData = async () => {
      if (isMounted) {
        await loadAdminData();
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [currentView, userRole, loadAdminData]);

  return {
    statistics,
    flaggedActivities,
    results,
  };
};
