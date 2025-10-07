import React, { useState, useRef, useEffect } from 'react';
import { streamAnswer, SPIRITS } from './services/geminiService';
import { Loader } from './components/Loader';
import { DecorativeSymbol } from './components/DecorativeSymbol';
import { SpiritSigil } from './components/SpiritSigil';

type SpiritKey = keyof typeof SPIRITS;

interface HistoryEntry {
  id: number;
  spiritKey: SpiritKey;
  spiritName: string;
  question: string;
  answer: string;
}

const App: React.FC = () => {
  const [selectedSpirit, setSelectedSpirit] = useState<SpiritKey | null>(null);
  const [loreSpiritKey, setLoreSpiritKey] = useState<SpiritKey | null>(null);
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isHistoryVisible, setIsHistoryVisible] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const answerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('solomonSpiritsHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (err) {
      console.error("Failed to load history:", err);
      localStorage.removeItem('solomonSpiritsHistory');
    }
  }, []);

  useEffect(() => {
    if (answerContainerRef.current) {
      answerContainerRef.current.scrollTop = answerContainerRef.current.scrollHeight;
    }
  }, [answer]);
  
  useEffect(() => {
    setQuestion('');
    setAnswer('');
    setError(null);
    setIsLoading(false);
  }, [selectedSpirit]);

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }).catch(err => {
      console.error("Failed to copy text:", err);
      alert("Failed to copy text to clipboard.");
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!question.trim() || isLoading || !selectedSpirit) return;

    setIsLoading(true);
    setAnswer('');
    setError(null);
    let fullAnswer = '';

    try {
      const answerStream = streamAnswer(question, selectedSpirit);
      for await (const chunk of answerStream) {
        fullAnswer += chunk;
        setAnswer((prev) => prev + chunk);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
      if (fullAnswer.trim() && selectedSpirit) {
        const newEntry: HistoryEntry = {
          id: Date.now(),
          spiritKey: selectedSpirit,
          spiritName: SPIRITS[selectedSpirit].name,
          question: question,
          answer: fullAnswer,
        };
        const updatedHistory = [newEntry, ...history];
        setHistory(updatedHistory);
        localStorage.setItem('solomonSpiritsHistory', JSON.stringify(updatedHistory));
      }
    }
  };
  
  const backgroundSymbols = Array.from({ length: 15 }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${20 + Math.random() * 20}s`,
      animationDelay: `${Math.random() * 10}s`,
    };
    return (
      <div key={i} className="symbol" style={style}>
        <SpiritSigil spiritKey={Object.keys(SPIRITS)[i % Object.keys(SPIRITS).length]} className="w-full h-full" />
      </div>
    );
  });

  const renderSpiritSelector = () => (
    <div className="relative z-10 w-full flex flex-col items-center flex-grow text-center">
        <header className="my-8 w-full max-w-5xl flex justify-center items-center relative">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-yellow-400">Grimoire of Solomon's Spirits</h1>
              <p className="text-lg text-gray-400 mt-2">Choose a spirit to commune with.</p>
            </div>
             <button
              onClick={() => setIsHistoryVisible(true)}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700/90 text-yellow-300 font-bold py-2 px-4 rounded-md transition-colors duration-200 border border-yellow-700"
              aria-label="View past communions"
            >
              View Archives
            </button>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-4">
            {Object.entries(SPIRITS).map(([key, spirit]) => (
                <div 
                    key={key} 
                    className="group bg-gray-800/60 backdrop-blur-sm border border-yellow-700 rounded-lg p-6 flex flex-col items-center gap-4 cursor-pointer hover:bg-gray-700/80 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105"
                    onClick={() => setLoreSpiritKey(key as SpiritKey)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Learn more about ${spirit.name}`}
                >
                    <SpiritSigil spiritKey={key} className="w-24 h-24 text-yellow-400 transition-all duration-300 group-hover:animate-[glow_2s_ease-in-out_infinite]" />
                    <h2 className="text-2xl font-bold text-yellow-300">{spirit.name}</h2>
                    <h3 className="text-md text-gray-400 italic">{spirit.title}</h3>
                    <p className="text-sm text-gray-500 flex-grow">{spirit.description}</p>
                </div>
            ))}
        </div>
    </div>
  );

  const renderLoreModal = () => {
    if (!loreSpiritKey) return null;
    const spirit = SPIRITS[loreSpiritKey];
    
    const handleCommune = () => {
      setSelectedSpirit(loreSpiritKey);
      setLoreSpiritKey(null);
    }
    
    const handleGoBack = () => {
      setLoreSpiritKey(null);
    }

    return (
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
        onClick={handleGoBack}
        role="dialog"
        aria-modal="true"
        aria-labelledby="spirit-lore-title"
      >
        <div 
          className="bg-gray-800/80 border border-yellow-700 rounded-lg p-8 max-w-2xl w-full text-center relative shadow-2xl shadow-yellow-900/50 transform animate-slide-up"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={handleGoBack} 
            className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-white transition-colors"
            aria-label="Close lore details"
          >
            &times;
          </button>
          
          <SpiritSigil spiritKey={loreSpiritKey} className="w-28 h-28 mx-auto text-yellow-400 animate-idle-sigil" />

          <h2 id="spirit-lore-title" className="text-4xl font-bold text-yellow-300 mt-4">{spirit.name}</h2>
          <h3 className="text-lg text-gray-400 italic mb-6">{spirit.title}</h3>
          
          <p className="text-gray-300 text-left leading-relaxed mb-8">{spirit.lore}</p>
          
          <div className="flex justify-center gap-6">
            <button
              onClick={handleGoBack}
              className="bg-gray-700 hover:bg-gray-600 text-yellow-200 font-bold py-3 px-8 rounded-md transition-colors duration-200"
            >
              Go Back
            </button>
            <button
              onClick={handleCommune}
              className="bg-yellow-600 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-md transition-colors duration-200"
            >
              Commune
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  const renderHistoryModal = () => {
    if (!isHistoryVisible) return null;
    
    const handleClearHistory = () => {
        if (window.confirm("Are you sure you wish to erase the archives? This act cannot be undone.")) {
            setHistory([]);
            localStorage.removeItem('solomonSpiritsHistory');
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setIsHistoryVisible(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-title"
        >
            <div
                className="bg-gray-800/80 border border-yellow-700 rounded-lg p-8 max-w-4xl w-full h-[90vh] flex flex-col text-center relative shadow-2xl shadow-yellow-900/50 transform animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="history-title" className="text-4xl font-bold text-yellow-300 mb-6">The Archives</h2>
                <button
                    onClick={() => setIsHistoryVisible(false)}
                    className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-white transition-colors"
                    aria-label="Close archives"
                >
                    &times;
                </button>

                <div className="flex-grow overflow-y-auto pr-4 -mr-4 space-y-6">
                    {history.length > 0 ? (
                        history.map(entry => (
                            <div key={entry.id} className="bg-gray-900/50 border border-yellow-800 rounded-lg p-4 text-left relative">
                                <div className="flex items-start gap-4">
                                    <SpiritSigil spiritKey={entry.spiritKey} className="w-16 h-16 text-yellow-500 flex-shrink-0 mt-1" />
                                    <div className="flex-grow">
                                        <h3 className="text-xl font-bold text-yellow-400">{entry.spiritName}</h3>
                                        <p className="text-sm text-gray-400 mb-2">Communéd on {new Date(entry.id).toLocaleDateString()}</p>
                                        <p className="font-semibold text-yellow-200">Your Inquiry: <span className="font-normal text-gray-300 italic">"{entry.question}"</span></p>
                                        <p className="font-semibold text-yellow-200 mt-2">Their Response:</p>
                                        <p className="whitespace-pre-wrap text-gray-300 leading-relaxed mt-1">{entry.answer}</p>
                                    </div>
                                </div>
                                 <button onClick={() => handleCopy(entry.answer, entry.id)} className="absolute bottom-2 right-2 bg-gray-700 hover:bg-gray-600 text-yellow-200 text-xs font-bold py-1 px-2 rounded transition-colors" aria-label="Copy response">
                                    {copiedId === entry.id ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <p>The archives are empty.</p>
                            <p>Commune with a spirit to begin your record.</p>
                        </div>
                    )}
                </div>

                {history.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-yellow-800">
                        <button onClick={handleClearHistory} className="bg-red-900/80 hover:bg-red-800/90 text-red-200 font-bold py-2 px-6 rounded-md transition-colors">
                            Clear Archives
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
  };

  const renderChatInterface = () => {
    if (!selectedSpirit) return null;
    const spirit = SPIRITS[selectedSpirit];
    return (
      <div className="relative z-10 w-full flex flex-col items-center flex-grow">
        <header className="text-center my-8">
            <button 
                onClick={() => setSelectedSpirit(null)}
                className="absolute top-4 left-4 text-yellow-400 hover:text-yellow-200 transition-colors"
                aria-label="Choose another spirit"
            >
                &larr; Change Spirit
            </button>
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-400">Communing with {spirit.name}</h1>
          <p className="text-lg text-gray-400 mt-2 italic">{spirit.title}</p>
        </header>
        
        <main className="w-full max-w-2xl flex-grow flex flex-col">
          <div 
            ref={answerContainerRef}
            className="relative bg-gray-800/80 backdrop-blur-sm border border-yellow-600 rounded-lg p-6 flex-grow mb-6 overflow-y-auto min-h-[200px] shadow-lg shadow-yellow-900/50"
          >
            {answer && !isLoading && (
               <button onClick={() => handleCopy(answer, 0)} className="absolute top-2 right-2 bg-gray-700/80 hover:bg-gray-600/90 text-yellow-200 text-xs font-bold py-1 px-3 rounded-md transition-colors z-20" aria-label="Copy response">
                    {copiedId === 0 ? 'Copied!' : 'Copy'}
                </button>
            )}
            {isLoading && !answer && <Loader spiritKey={selectedSpirit} />}
            {!isLoading && !answer && (
               <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <DecorativeSymbol spiritKey={selectedSpirit} className="animate-idle-sigil" />
                  <p className="mt-4">{spirit.name} awaits your question...</p>
               </div>
            )}
            <p className="whitespace-pre-wrap leading-relaxed">{answer}</p>
          </div>

          {error && (
            <div className="bg-red-900/80 backdrop-blur-sm border border-red-500 text-red-200 p-3 rounded-md mb-4 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={`Ask ${spirit.name}...`}
              disabled={isLoading}
              className="flex-grow bg-gray-700/80 backdrop-blur-sm border border-yellow-700 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-white placeholder-gray-400 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !question.trim()}
              className="bg-yellow-600 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-md disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isLoading ? 'Consulting...' : 'Inquire'}
            </button>
          </form>
        </main>

        <footer className="text-center text-gray-500 text-sm py-4 mt-auto">
          <p>Powered by arcane energies and Gemini.</p>
        </footer>
      </div>
    );
  };

  return (
    <div className="bg-gray-900 text-yellow-100 min-h-screen font-serif flex flex-col items-center p-4 relative overflow-hidden">
       <style>{`
        @keyframes drift {
          from { transform: translateY(0) rotate(0deg); }
          to { transform: translateY(-120vh) rotate(360deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.1; }
        }
        .symbol-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
        }
        .symbol {
          position: absolute;
          color: #fde047; /* yellow-300 */
          width: 50px;
          height: 50px;
          animation: drift linear infinite, twinkle 5s ease-in-out infinite alternate;
          top: 110vh; /* Start from bottom */
        }
        @keyframes glow {
          0%, 100% {
            filter: drop-shadow(0 0 5px rgba(253, 224, 71, 0.7));
          }
          50% {
            filter: drop-shadow(0 0 15px rgba(253, 224, 71, 1));
          }
        }
        @keyframes subtle-pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.03);
          }
        }
        @keyframes loading-pulse {
          0%, 100% {
            transform: scale(0.95);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.05);
            opacity: 1;
          }
        }
        .animate-idle-sigil {
          animation: glow 4s ease-in-out infinite, subtle-pulse 5s ease-in-out infinite;
        }
        .animate-loading-sigil {
          animation: glow 2s ease-in-out infinite, loading-pulse 1.5s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
        }
      `}</style>
      <div className="symbol-bg">{backgroundSymbols}</div>
      
      {selectedSpirit ? renderChatInterface() : renderSpiritSelector()}
      {renderLoreModal()}
      {renderHistoryModal()}

    </div>
  );
};

export default App;
