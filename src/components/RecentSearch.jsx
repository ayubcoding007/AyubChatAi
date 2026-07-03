import { useEffect } from 'react';

function RecentSearch({ recentHistory, setRecentHistory, setSelectedHistory }) {
  
  // Load history from localStorage on component mount
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('history')) || [];
    setRecentHistory(history);
  }, []);

  const SearchIcon = () => (
    <svg className="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
  );

  const TrashIcon = () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  );

  const XIcon = () => (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );

  const clearHistory = () => {
    localStorage.removeItem('history');
    setRecentHistory([]);
  };

  const clearSelectedHistory = (selectedItem) => {
    let history = JSON.parse(localStorage.getItem('history')) || [];
    history = history.filter(item => item !== selectedItem);
    setRecentHistory(history);
    localStorage.setItem('history', JSON.stringify(history));
  };

  // ✅ Handle click on history item
  const handleHistoryClick = (item) => {
    console.log('Clicked history item:', item); // Debug log
    setSelectedHistory(item);
  };

  return (
    <div className="w-72 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md 
                    border-r border-gray-200 dark:border-gray-700 
                    flex flex-col transition-all duration-300">
      
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SearchIcon />
            <h2 className="font-semibold text-gray-800 dark:text-white">History</h2>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              ({recentHistory?.length || 0})
            </span>
          </div>
          {recentHistory?.length > 0 && (
            <button
              onClick={clearHistory}
              className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 
                       text-gray-500 hover:text-red-500 transition-all duration-200"
              title="Clear all history"
            >
              <TrashIcon />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {recentHistory?.length > 0 ? (
          <ul className="space-y-1">
            {recentHistory.map((item, index) => (
              <li key={index}>
                <div className="group flex items-center gap-2 px-3 py-2 rounded-lg
                              hover:bg-purple-50 dark:hover:bg-purple-900/20
                              transition-all duration-200 cursor-pointer">
                  <button
                    onClick={() => handleHistoryClick(item)}
                    className="flex-1 text-left text-sm text-gray-700 dark:text-gray-300 
                             truncate group-hover:text-purple-600 dark:group-hover:text-purple-400"
                  >
                    {item}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearSelectedHistory(item);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded
                             hover:bg-gray-200 dark:hover:bg-gray-700
                             transition-all duration-200"
                    title="Remove from history"
                  >
                    <XIcon />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <SearchIcon />
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">No search history</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Start asking questions!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecentSearch;