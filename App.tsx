import { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, User, ChevronRight, CheckCircle2, AlertCircle, Info, Calendar,
  Moon, Sun, Globe, CalendarPlus, CheckSquare, MapPin, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

type Message = {
  id: string;
  type: 'bot' | 'user' | 'system';
  content: React.ReactNode;
  options?: string[];
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      type: 'bot',
      content: (
        <div className="space-y-2 text-gray-900 dark:text-gray-100">
          <p className="font-semibold text-xl">Welcome to CivicGuide AI! 🗳️</p>
          <p className="text-lg">I am here to guide you step-by-step through the election process.</p>
          <p className="font-semibold mt-4 text-lg">Let's start 👇</p>
          <p className="text-lg">Which country are you voting in? 📍</p>
        </div>
      ),
      options: ['India']
    }
  ]);
  const [input, setInput] = useState('');
  const [country, setCountry] = useState('');
  const [isFirstTime, setIsFirstTime] = useState<boolean | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [language] = useState('English');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addMessage = (message: Omit<Message, 'id'>) => {
    setMessages(prev => [...prev, { ...message, id: Math.random().toString(36).substring(7) }]);
  };

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;

    addMessage({ type: 'user', content: text });
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      processResponse(text);
    }, 1200);
  };

  const processResponse = (text: string) => {
    const lowerText = text.toLowerCase();

    // FAQ Engine Check
    if (lowerText.includes('without id') || lowerText.includes('no id')) {
      return addMessage({
        type: 'bot',
        content: "Depending on your region, you might be able to vote with alternative documents like a utility bill, bank statement, or by casting a provisional ballot. Always double-check your local election board website! 📄",
        options: ['Back to main options']
      });
    }
    if (lowerText.includes('another city') || lowerText.includes('away')) {
      return addMessage({
        type: 'bot',
        content: "If you are away from your registered address, you usually need to request an **Absentee Ballot** or **Mail-in Ballot** in advance. Have you requested one?",
        options: ['Learn about Absentee Voting', 'Back to main options']
      });
    }
    if (lowerText.includes('miss registration') || lowerText.includes('missed')) {
      return addMessage({
        type: 'bot',
        content: "Some regions offer **Same-Day Voter Registration** at the polling place! If yours doesn't, you may unfortunately not be able to vote in this specific election, but you can register for the next one. 📆",
        options: ['Check eligibility', 'Back to main options']
      });
    }

    // Voting Day Simulation Flow
    if (lowerText.includes('simulation step')) {
      const step = parseInt(lowerText.split(' ')[2]);
      if (step === 1) {
        addMessage({
          type: 'system',
          content: (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
              <h3 className="font-bold flex items-center gap-2 mb-2"><MapPin size={18}/> Step 1: The Check-in Desk</h3>
              <p className="text-sm mb-3">You arrive at the polling station. A poll worker asks for your name and ID.</p>
              <div className="flex gap-2">
                <span className="text-xs bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-sm border border-gray-200 dark:border-gray-700">Hand over ID</span>
              </div>
            </div>
          ),
          options: ['simulation step 2']
        });
      } else if (step === 2) {
        addMessage({
          type: 'system',
          content: (
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800">
              <h3 className="font-bold flex items-center gap-2 mb-2"><CheckSquare size={18}/> Step 2: The Voting Booth</h3>
              <p className="text-sm mb-3">You are given a ballot and directed to a private booth. You fill in the circles next to your chosen candidates.</p>
              <div className="flex gap-2">
                <span className="text-xs bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-sm border border-gray-200 dark:border-gray-700">Review Ballot</span>
                <span className="text-xs bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-sm border border-gray-200 dark:border-gray-700">Cast Ballot</span>
              </div>
            </div>
          ),
          options: ['simulation step 3']
        });
      } else if (step === 3) {
        addMessage({
          type: 'system',
          content: (
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-200 dark:border-green-800">
              <h3 className="font-bold flex items-center gap-2 mb-2"><CheckCircle2 size={18} className="text-green-600"/> Step 3: Success!</h3>
              <p className="text-sm">You slide your ballot into the scanner. The machine beeps. You get an "I Voted" sticker! 🎉</p>
            </div>
          ),
          options: ['Back to main options']
        });
      }
      return;
    }

    // Step 1: Country Selection
    if (!country) {
      setCountry(text);
      // Mocking API delay for location data
      addMessage({
        type: 'bot',
        content: `Great! We've loaded the civic data for ${text}. Is this your first time voting? 🆕`,
        options: ['Yes, first time', 'No, I have voted before']
      });
      return;
    }

    // Step 2: First time selection
    if (isFirstTime === null) {
      const isFirst = lowerText.includes('yes');
      setIsFirstTime(isFirst);
      
      addMessage({
        type: 'bot',
        content: (
          <div className="space-y-3">
            <p>Perfect. Let's get you ready for election day.</p>
            <p className="font-medium">What would you like to explore?</p>
          </div>
        ),
        options: [
          '1️⃣ Check if you can vote',
          '2️⃣ Learn how to register',
          '3️⃣ Understand voting day',
          '4️⃣ See important dates',
          '5️⃣ Get my checklist'
        ]
      });
      return;
    }

    // Main Menu Routing
    if (lowerText.includes('check') || lowerText.includes('1') || lowerText.includes('can vote')) {
      addMessage({
        type: 'bot',
        content: (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <CheckCircle2 size={20} />
              <span className="font-medium">Eligibility Checker</span>
            </div>
            <ul className="space-y-2 text-sm md:text-base list-disc pl-5">
              <li>Are you a citizen of {country}?</li>
              <li>Will you be 18 or older on election day?</li>
            </ul>
            <p className="mt-2 text-sm text-green-600 dark:text-green-400 font-medium">If yes to both, you are likely eligible! ✅</p>
            <p className="font-medium mt-4">What would you like to do next?</p>
          </div>
        ),
        options: ['Learn how to register', 'Back to main options']
      });
    } 
    else if (lowerText.includes('register') || lowerText.includes('2') || lowerText.includes('absentee')) {
      addMessage({
        type: 'bot',
        content: (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <AlertCircle size={20} />
              <span className="font-medium">Registration Steps</span>
            </div>
            <ol className="space-y-2 text-sm md:text-base list-decimal pl-5">
              <li>Visit the official voter portal.</li>
              <li>Fill out Form 6 (for new voters) online or mail it in.</li>
              <li>Wait for confirmation and your Voter ID card in the mail.</li>
            </ol>
            <a 
              href="https://voters.eci.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block mt-2 text-[15px] text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-1"
            >
              🔗 Visit the Voter Portal (voters.eci.gov.in)
            </a>
            <p className="mt-4 font-medium">Ready for the next step?</p>
          </div>
        ),
        options: ['Understand voting day', 'Back to main options']
      });
    }
    else if (lowerText.includes('voting day') || lowerText.includes('3') || lowerText.includes('next step')) {
      addMessage({
        type: 'bot',
        content: (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Info size={20} />
              <span className="font-medium">Voting Day Guide</span>
            </div>
            <p className="text-sm">We can walk you through a quick simulation of what to expect at the polling place.</p>
            <p className="mt-4 font-medium">What would you like to do next?</p>
          </div>
        ),
        options: ['Start Simulation 🎮', 'Get my checklist', 'Back to main options']
      });
    }
    else if (lowerText.includes('dates') || lowerText.includes('4')) {
      addMessage({
        type: 'bot',
        content: (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Calendar size={20} />
              <span className="font-medium">Important Deadlines</span>
            </div>
            <p className="text-sm">Based on typical {country} elections:</p>
            <p className="text-sm">Register at least <span className="font-bold text-red-500">30 days</span> before voting.</p>
            
            <button className="flex items-center gap-2 w-full justify-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white py-2 px-4 rounded-lg transition-colors mt-3 text-sm">
              <CalendarPlus size={16} />
              Add to Google Calendar
            </button>
            <p className="mt-4 font-medium">What would you like to do next?</p>
          </div>
        ),
        options: ['Back to main options']
      });
    }
    else if (lowerText.includes('checklist') || lowerText.includes('5')) {
      addMessage({
        type: 'bot',
        content: (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <CheckSquare size={20} />
              <span className="font-medium">Your Voting Checklist</span>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700 text-sm space-y-2">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-blue-500" /> <span>Valid Photo ID</span></label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-blue-500" /> <span>Proof of Address (if needed)</span></label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-blue-500" /> <span>Black or Blue Pen</span></label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-blue-500" /> <span>Sample Ballot / Notes</span></label>
            </div>
            <button className="flex items-center gap-2 w-full justify-center bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/40 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 py-2 px-4 rounded-lg transition-colors mt-3 text-sm">
              <Download size={16} />
              Save Checklist
            </button>
            <p className="mt-4 font-medium">What would you like to do next?</p>
          </div>
        ),
        options: ['Back to main options']
      });
    }
    else if (lowerText.includes('simulation 🎮') || lowerText.includes('start simulation')) {
      handleSend('simulation step 1');
    }
    else {
      addMessage({
        type: 'bot',
        content: "I didn't quite catch that. You can ask me a question like 'What if I miss registration?' or choose from the main options:",
        options: [
          '1️⃣ Check if you can vote',
          '2️⃣ Learn how to register',
          '3️⃣ Understand voting day',
          '4️⃣ See important dates',
          '5️⃣ Get my checklist'
        ]
      });
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-0 md:p-4 font-sans transition-colors duration-300`}>
      
      {/* Top Navbar for Mobile/Desktop Polish */}
      <div className="w-full max-w-3xl flex justify-between items-center p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 md:relative z-10 md:rounded-t-3xl border-b md:border border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Bot size={20} />
          </div>
          <span className="font-bold text-gray-900 dark:text-white hidden sm:block">CivicGuide AI</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 px-2 py-1.5 rounded-lg transition-colors">
            <Globe size={16} /> <span className="hidden sm:inline">{language}</span>
          </button>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* Main Chat Interface */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl flex-1 md:flex-none bg-white dark:bg-gray-900 md:rounded-b-3xl shadow-xl overflow-hidden flex flex-col h-[100dvh] md:h-[700px] border-x border-b border-gray-200 dark:border-gray-800"
      >
        
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] dark:bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex w-full ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex w-full ${message.type === 'user' ? 'justify-end' : 'max-w-[90%]'} items-end gap-2 sm:gap-3`}>
                  
                  {/* Avatar (Hidden for system messages) */}
                  {message.type !== 'system' && (
                    <div className={`flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-sm
                      ${message.type === 'bot' 
                        ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' 
                        : 'bg-indigo-600 text-white order-2'}`}
                    >
                      {message.type === 'bot' ? <Bot size={20} /> : <User size={20} />}
                    </div>
                  )}

                  {/* Message Content */}
                  <div className={`flex flex-col gap-2 ${message.type === 'user' ? 'items-end order-1' : 'items-start w-full'}`}>
                    {message.type === 'system' ? (
                      <div className="w-full text-gray-900 dark:text-gray-100">
                        {message.content}
                      </div>
                    ) : (
                      <div className={`px-4 sm:px-5 py-3 sm:py-4 text-[16px] sm:text-[17px] font-medium leading-relaxed shadow-sm
                        ${message.type === 'bot'
                          ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-50 rounded-2xl rounded-bl-sm border border-gray-200 dark:border-gray-700'
                          : 'bg-blue-600 text-white rounded-2xl rounded-br-sm shadow-md'}`}
                      >
                        {message.content}
                      </div>
                    )}

                    {/* Quick Options */}
                    {message.options && (
                      <div className="flex flex-wrap gap-2 mt-2 w-full">
                        {message.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(option.replace('simulation step 2', 'simulation step 2').replace('simulation step 3', 'simulation step 3'))}
                            className="text-[15px] font-medium px-4 py-2.5 bg-white dark:bg-gray-800 border-2 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/50 transition-all shadow-sm flex items-center gap-1.5 active:scale-95"
                          >
                            {option.includes('simulation') ? 'Proceed to next step' : option}
                            {!option.includes('simulation') && <ChevronRight size={14} className="opacity-50" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                </div>
              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex w-full justify-start"
              >
                <div className="flex items-end gap-3">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 shadow-sm">
                    <Bot size={20} />
                  </div>
                  <div className="px-5 py-4 bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm shadow-sm flex gap-1.5 items-center h-[52px]">
                    <motion.div className="w-2 h-2 bg-gray-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-2 h-2 bg-gray-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-2 h-2 bg-gray-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} className="h-4" />
        </div>

        {/* Input Area */}
        <div className="p-3 sm:p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2 max-w-full"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or reply here..."
              disabled={isTyping}
              className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-5 py-3.5 rounded-full outline-none focus:ring-2 focus:ring-blue-500/50 transition-all border border-transparent focus:border-blue-300 dark:focus:border-blue-700 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="h-12 w-12 flex-shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95"
            >
              <Send size={20} className="ml-0.5" />
            </button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider">CivicGuide AI is neutral and process-based</span>
          </div>
        </div>
        
      </motion.div>
    </div>
  );
}
