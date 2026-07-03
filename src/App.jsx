import { useEffect, useRef, useState } from 'react'
import './App.css'
import { URL } from './constants';
import RecentSearch from './components/RecentSearch';
import QuestionAnswer from './components/QuestionAnswer';

function App() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState([]);
  const [recentHistory, setRecentHistory] = useState(
    JSON.parse(localStorage.getItem('history')) || []
  );
  const [selectedHistory, setSelectedHistory] = useState('');
  const [loader, setLoader] = useState(false);
  const [darkMode, setDarkMode] = useState('dark');
  const scrollToAns = useRef();
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // ✅ IMPORTANT: This useEffect triggers when selectedHistory changes
  useEffect(() => {
    if (selectedHistory) {
      askQuestion();
    }
  }, [selectedHistory]);

  const askQuestion = async () => {
    // If no question and no selectedHistory, return
    if (!question && !selectedHistory) return;

    const query = question || selectedHistory;
    const formattedQuery = query.charAt(0).toUpperCase() + query.slice(1).trim();

    // Only save to history if user typed (not from history click)
    if (question) {
      let history = JSON.parse(localStorage.getItem('history')) || [];
      history = [formattedQuery, ...history.filter(h => h !== formattedQuery)];
      history = history.slice(0, 20);
      localStorage.setItem('history', JSON.stringify(history));
      setRecentHistory(history);
    }

    const payload = {
      "contents": [{ "parts": [{ "text": query }] }]
    };

    setLoader(true);
    setResult(prev => [...prev, { type: 'q', text: query }]);

    try {
      let response = await fetch(URL, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      response = await response.json();
      
      let dataString = response.candidates[0].content.parts[0].text;
      
      setResult(prev => [...prev, { type: 'a', text: dataString }]);

      setTimeout(() => {
        scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;
      }, 100);

    } catch (error) {
      setResult(prev => [...prev, { 
        type: 'a', 
        text: '⚠️ Sorry, something went wrong. Please try again.' 
      }]);
    }

    setQuestion('');
    setSelectedHistory(''); // Reset after using
    setLoader(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode === 'dark');
  }, [darkMode]);

  const suggestions = [
    "What is React?",
    "Explain AI in simple terms",
    "How to learn coding?",
    "Write a poem about nature"
  ];

  const SunIcon = () => (
    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );

  const MoonIcon = () => (
    <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );

  const SparklesIcon = () => (
    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zm7-8a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0V6h-1a1 1 0 110-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
  );

  const SendIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
  );

  return (
    <div className={`h-screen flex flex-col ${darkMode === 'dark' ? 'dark' : ''}`}>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        
        <RecentSearch 
          recentHistory={recentHistory} 
          setRecentHistory={setRecentHistory} 
          setSelectedHistory={setSelectedHistory} 
        />

        <div className="flex-1 flex flex-col relative">
          
          <header className="flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <img 
                src="/AyubChatAi.png" 
                alt="AyubChatAI Logo" 
                className="w-10 h-10 rounded-xl object-cover"
              />
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                AyubChatAI
              </h1>
            </div>
            
           
          </header>

          <div 
            ref={scrollToAns} 
            className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 chat-container"
          >
            {result.length === 0 && !loader ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="p-6 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 mb-6">
                  <img 
                    src="/AyubChatAi.png" 
                    alt="AyubChatAI Logo" 
                    className="w-20 h-20 rounded-2xl object-cover"
                  />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                  Welcome to AyubChatAI!
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Ask me anything — I'm here to assist!
                </p>
                <div className="flex flex-wrap gap-2 justify-center max-w-md">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setQuestion(suggestion);
                        setTimeout(() => askQuestion(), 100);
                      }}
                      className="px-4 py-2 text-sm rounded-full border border-gray-300 dark:border-gray-600 
                               hover:bg-purple-500 hover:text-white dark:hover:bg-purple-600 
                               transition-all duration-200 text-gray-700 dark:text-gray-300"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              result.map((item, index) => (
                <QuestionAnswer key={index} item={item} index={index} />
              ))
            )}

            {loader && (
              <div className="flex items-start gap-3 animate-fadeIn">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a2 2 0 012 2v.5a2 2 0 01-2 2 2 2 0 01-2-2V4a2 2 0 012-2zm-6 8a2 2 0 012-2h8a2 2 0 012 2v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5zm10 0a2 2 0 00-2-2H6a2 2 0 00-2 2v5a2 2 0 002 2h8a2 2 0 002-2v-5z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex gap-1 p-3 bg-gray-200 dark:bg-gray-700 rounded-2xl rounded-tl-none">
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-custom animation-delay-100"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-custom animation-delay-200"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-custom animation-delay-300"></span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
            <div className="max-w-4xl mx-auto flex items-center gap-3">
              <input
                ref={inputRef}
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                className="flex-1 px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 
                         bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white
                         focus:outline-hidden focus:ring-2 focus:ring-purple-500 focus:border-transparent
                         transition-all duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
              <button
                onClick={askQuestion}
                disabled={!question && !selectedHistory}
                className="p-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 
                         text-white hover:scale-105 hover:shadow-lg 
                         disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none
                         transition-all duration-200 flex items-center justify-center"
              >
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;