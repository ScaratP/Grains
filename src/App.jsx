import React, { useState, useEffect, useRef } from 'react';
import { Settings, Play, Pause, RefreshCw, X, Check, DollarSign, Clock, Hourglass, Calendar as CalendarIcon, StickyNote, Plus, Trash2, RotateCcw, Save, Bell, BellRing, Move, Wallet, Image as ImageIcon, History } from 'lucide-react';

// ----------------------------------------------------------------------
// 主題設定檔 (THEMES Configuration)
// ----------------------------------------------------------------------
const THEMES = [
  {
    id: 'theme-1',
    name: '莫蘭迪花園',
    color: '#5d7b9f', 
    previewStyle: { background: 'linear-gradient(135deg, #dadedf 0%, #c0cfb2 25%, #95a58d 50%, #9baed4 75%, #5d7b9f 100%)' } 
  },
  {
    id: 'theme-2',
    name: '復古甜粉',
    color: '#e6738e', 
    previewStyle: { background: 'linear-gradient(135deg, #6bb1ad 0%, #a7bcbd 25%, #edecdb 50%, #e5a9a9 75%, #e6738e 100%)' }
  },
  {
    id: 'theme-3',
    name: '冰島藍湖',
    color: '#447f98', 
    previewStyle: { background: 'linear-gradient(135deg, #447f98 0%, #629bb5 25%, #dadee1 50%, #b9d8e1 75%, #d6ebf3 100%)' }
  }
];

// ----------------------------------------------------------------------
// 輔助組件：真實翻頁卡片 (Animated Flip Card)
// ----------------------------------------------------------------------
const FlipCard = ({ number, label, themeColor, fontClass }) => {
  const [currentNumber, setCurrentNumber] = useState(number);
  const [previousNumber, setPreviousNumber] = useState(number);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    if (number !== currentNumber) {
      setPreviousNumber(currentNumber);
      setCurrentNumber(number);
      setIsFlipping(true);

      const timer = setTimeout(() => {
        setIsFlipping(false);
        setPreviousNumber(number); 
      }, 600); 

      return () => clearTimeout(timer);
    }
  }, [number, currentNumber]);

  const pad = (num) => num.toString().padStart(2, '0');

  return (
    <div className="flex flex-col items-center mx-1 sm:mx-2 group perspective-container">
      <div className={`relative w-14 h-16 sm:w-20 sm:h-24 md:w-24 md:h-32 rounded-lg shadow-md border border-gray-100 ${fontClass}`} 
           style={{ perspective: '400px' }}
      >
        <div className="absolute inset-0 bg-white rounded-lg flex flex-col overflow-hidden">
          <div className="h-1/2 flex items-end justify-center overflow-hidden bg-gray-50 border-b border-gray-100">
             <span className="text-3xl sm:text-5xl md:text-6xl font-bold translate-y-[50%]" style={{ color: themeColor }}>
                {pad(currentNumber)}
             </span>
          </div>
          <div className="h-1/2 flex items-start justify-center overflow-hidden bg-white">
             <span className="text-3xl sm:text-5xl md:text-6xl font-bold -translate-y-[50%]" style={{ color: themeColor }}>
                {pad(previousNumber)}
             </span>
          </div>
        </div>

        {isFlipping && (
          <div 
              key={`top-${previousNumber}-${currentNumber}`}
              className="absolute top-0 left-0 w-full h-1/2 bg-gray-50 rounded-t-lg border-b border-gray-200 overflow-hidden backface-hidden origin-bottom z-20 animate-flip-down-top"
              style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-full h-[200%] flex items-center justify-center">
              <span className="text-3xl sm:text-5xl md:text-6xl font-bold" style={{ color: themeColor }}>
                {pad(previousNumber)}
              </span>
            </div>
          </div>
        )}

        {isFlipping && (
          <div 
              key={`bottom-${previousNumber}-${currentNumber}`}
              className="absolute top-1/2 left-0 w-full h-1/2 bg-white rounded-b-lg overflow-hidden backface-hidden origin-top z-20 animate-flip-down-bottom"
              style={{ transformStyle: 'preserve-3d', transform: 'rotateX(90deg)' }}
          >
             <div className="w-full h-[200%] flex items-center justify-center -translate-y-1/2">
              <span className="text-3xl sm:text-5xl md:text-6xl font-bold" style={{ color: themeColor }}>
                {pad(currentNumber)}
              </span>
            </div>
          </div>
        )}

        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-300 z-30 shadow-sm opacity-50"></div>
      </div>
      
      <span className="mt-2 text-[10px] sm:text-xs font-medium text-gray-400 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

// ----------------------------------------------------------------------
// 輔助組件：小豬撲滿存錢動畫
// ----------------------------------------------------------------------
const PiggyBankBackground = ({ isActive, themeColor }) => {
  const coins = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    delay: i * 0.6, 
    leftOffset: (i % 2 === 0 ? -20 : 20) + (Math.random() * 20 - 10) 
  }));

  return (
    <div 
      className={`absolute inset-0 z-[5] flex items-center justify-center pointer-events-none overflow-hidden transition-all duration-700 ${isActive ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="relative w-[85vh] h-[85vh] max-w-none">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-sm"
          fill="none" 
          stroke={themeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M40 100 C 20 100, 10 130, 30 150 L 30 170 L 50 170 L 50 155 C 80 165, 120 165, 150 155 L 150 170 L 170 170 L 170 150 C 190 130, 180 100, 160 100 Z" className="opacity-80"/>
          <path d="M45 115 C 45 115, 40 105, 50 100" />
          <path d="M155 115 C 155 115, 160 105, 150 100" />
          <circle cx="60" cy="125" r="2" fill="currentColor" />
          <circle cx="140" cy="125" r="2" fill="currentColor" />
          <ellipse cx="100" cy="135" rx="15" ry="10" strokeWidth="1.5" />
          <circle cx="95" cy="135" r="1.5" fill="currentColor" /> 
          <circle cx="105" cy="135" r="1.5" fill="currentColor" /> 
          <ellipse cx="100" cy="90" rx="20" ry="3" fill="none" strokeWidth="1.5" />
        </svg>

        {isActive && coins.map((coin) => (
           <div 
             key={coin.id}
             className="absolute top-0 left-1/2 text-5xl animate-drop-coin"
             style={{ 
               color: '#fbbf24', 
               animationDelay: `${coin.delay}s`,
               marginLeft: `${coin.leftOffset}px`,
               opacity: 0,
               textShadow: '0 2px 5px rgba(0,0,0,0.1)'
             }}
           >
             🪙
           </div>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 輔助組件：可拖曳便利貼
// ----------------------------------------------------------------------
const StickyNotePad = ({ isOpen, onClose, todos, setTodos, themeColor, pos, setPos }) => {
  const [newTask, setNewTask] = useState("");
  const isDragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    isDragging.current = true;
    dragOffset.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      setPos({
        x: e.clientX - dragOffset.current.x,
        y: e.clientY - dragOffset.current.y
      });
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const parseTimeFromText = (text) => {
    const now = new Date();
    let targetTime = null;
    const dateRegex = /(\d{1,2})[/-月](\d{1,2})[日\s]*(\d{1,2})[:：](\d{2})/;
    const timeRegex = /(\d{1,2})[:：](\d{2})/;
    const dateMatch = text.match(dateRegex);
    const timeMatch = text.match(timeRegex);

    if (dateMatch) {
      const month = parseInt(dateMatch[1]) - 1; 
      const day = parseInt(dateMatch[2]);
      const hour = parseInt(dateMatch[3]);
      const minute = parseInt(dateMatch[4]);
      targetTime = new Date(now.getFullYear(), month, day, hour, minute);
      if (targetTime < now && month < now.getMonth()) {
         targetTime.setFullYear(now.getFullYear() + 1);
      }
    } else if (timeMatch) {
      const hour = parseInt(timeMatch[1]);
      const minute = parseInt(timeMatch[2]);
      targetTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute);
      if (targetTime < now) {
        targetTime.setDate(targetTime.getDate() + 1);
      }
    }
    return targetTime;
  };
  
  const handleAdd = () => {
    if (!newTask.trim()) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
    const targetTime = parseTimeFromText(newTask);
    let alarmData = null;

    if (targetTime) {
        if (targetTime < now) {
            alert("哎呀！時光機還沒發明，不能設定過去的時間當鬧鐘喔～ 🕰️");
            return;
        }
        alarmData = targetTime.getTime();
    }

    setTodos([...todos, { 
        id: Date.now(), 
        time: timeStr, 
        text: newTask, 
        completed: false,
        alarmTime: alarmData, 
        alarmTriggered: false
    }]);
    setNewTask("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  if (!isOpen) return null;

  return (
    <div 
        className="fixed z-40 w-72 bg-yellow-100 rounded-bl-3xl shadow-[5px_5px_15px_rgba(0,0,0,0.15)] animate-in fade-in zoom-in duration-200 border border-yellow-200"
        style={{ left: pos.x, top: pos.y, transform: 'rotate(1deg)' }}
    >
       <div className="p-4 flex flex-col h-full relative">
          <div 
            onMouseDown={handleMouseDown}
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-red-400 shadow-sm border border-red-500 z-50 cursor-grab active:cursor-grabbing flex items-center justify-center group"
            title="按住我拖曳便利貼"
          >
             <div className="w-1.5 h-1.5 bg-red-800/30 rounded-full"></div>
             <span className="absolute -top-8 bg-black/70 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                 按住拖曳
             </span>
          </div>
          
          <div className="flex justify-between items-center mb-3 border-b border-yellow-200 pb-2 mt-2">
            <h3 className="font-handwriting font-bold text-yellow-800 flex items-center gap-2">
              <StickyNote size={18} /> 待辦事項
            </h3>
            <button onClick={onClose} className="text-yellow-600 hover:text-yellow-800">
              <X size={18} />
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-yellow-300">
            {todos.length === 0 && (
              <p className="text-yellow-600/50 text-sm italic text-center py-4">
                  輸入 "1/5 13:00 交作業"<br/>自動設定鬧鐘 🔔
              </p>
            )}
            {todos.map(todo => (
              <div key={todo.id} className="group flex items-start gap-2 text-sm border-b border-yellow-200/50 pb-1">
                 <button 
                  onClick={() => handleToggle(todo.id)}
                  className={`mt-0.5 w-4 h-4 rounded border border-yellow-400 flex items-center justify-center transition-colors flex-shrink-0 ${todo.completed ? 'bg-yellow-400' : 'bg-transparent'}`}
                 >
                   {todo.completed && <Check size={10} className="text-white" />}
                 </button>
                 <div className={`flex-1 break-words ${todo.completed ? 'line-through text-yellow-600/50' : 'text-yellow-900'}`}>
                    <div className="flex justify-between items-center mb-0.5">
                        <span className="font-mono text-[10px] text-yellow-600">{todo.time}</span>
                        {todo.alarmTime && !todo.completed && (
                             <span className="text-[10px] bg-red-100 text-red-600 px-1 rounded-full flex items-center gap-0.5" title={new Date(todo.alarmTime).toLocaleString()}>
                                 <Bell size={8} /> {new Date(todo.alarmTime).getHours()}:{String(new Date(todo.alarmTime).getMinutes()).padStart(2, '0')}
                             </span>
                        )}
                    </div>
                    {todo.text}
                 </div>
                 <button onClick={() => handleDelete(todo.id)} className="opacity-0 group-hover:opacity-100 text-yellow-500 hover:text-red-400 transition-opacity flex-shrink-0">
                   <Trash2 size={14} />
                 </button>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-2 border-t border-yellow-200 flex gap-2">
            <input 
              type="text" 
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="例如: 15:30 喝下午茶"
              className="flex-1 bg-yellow-50/50 border-none rounded px-2 py-1 text-sm text-yellow-900 placeholder-yellow-500 focus:ring-1 focus:ring-yellow-400 outline-none"
            />
            <button onClick={handleAdd} className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 rounded p-1 transition-colors">
              <Plus size={18} />
            </button>
          </div>
       </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 鬧鐘響鈴通知 Modal
// ----------------------------------------------------------------------
const AlarmModal = ({ alarm, onClose }) => {
    if (!alarm) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full border-t-4 border-red-400 flex flex-col items-center text-center animate-bounce-short">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-500 animate-wiggle">
                    <BellRing size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">時間到囉！</h3>
                <p className="text-gray-500 text-sm mb-4">現在時間 {new Date().toLocaleTimeString('zh-TW', {hour: '2-digit', minute:'2-digit'})}</p>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 w-full mb-6">
                    <p className="font-bold text-lg text-gray-800 break-words">{alarm.text}</p>
                </div>
                <p className="text-sm text-gray-600 mb-6 italic">「你能做到的！稍微休息一下或是完成它吧！✨」</p>
                <button 
                    onClick={onClose}
                    className="w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-700 transition-colors shadow-lg active:scale-95"
                >
                    收到！立刻執行 💪
                </button>
            </div>
        </div>
    );
};

// ----------------------------------------------------------------------
// 歡迎回來通知 Toast (顯示詳細時間)
// ----------------------------------------------------------------------
const WelcomeBackToast = ({ earnedAmount, onClose, lastLeaveTime, originalStartTime }) => {
    const formatTime = (timestamp) => {
        if (!timestamp) return '未知時間';
        return new Date(timestamp).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="fixed top-24 right-4 z-[55] bg-white rounded-xl shadow-xl border border-green-100 p-4 animate-in slide-in-from-right duration-500 flex flex-col gap-3 max-w-sm w-full">
            <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-full text-green-600 flex-shrink-0">
                    <Wallet size={20} />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-gray-800 text-sm">歡迎回來！</h4>
                    <p className="text-xs text-gray-500 mt-1">
                        在你離開的這段時間，小豬撲滿幫你默默存了 <span className="font-bold text-green-600">${earnedAmount.toFixed(2)}</span> 喔！
                    </p>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                    <X size={16} />
                </button>
            </div>
            
            {/* 詳細時間資訊 */}
            <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600 space-y-1">
                <div className="flex justify-between">
                    <span className="flex items-center gap-1"><History size={12}/> 最初開始時間:</span>
                    <span className="font-mono font-medium">{formatTime(originalStartTime)}</span>
                </div>
                {lastLeaveTime && (
                    <div className="flex justify-between">
                        <span className="flex items-center gap-1"><RotateCcw size={12}/> 上次離開時間:</span>
                        <span className="font-mono font-medium">{formatTime(lastLeaveTime)}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

// ----------------------------------------------------------------------
// 主應用程式
// ----------------------------------------------------------------------
export default function SalaryClock() {
  const [time, setTime] = useState(new Date());
  const [money, setMoney] = useState(0);
  const [baseMoney, setBaseMoney] = useState(0); // 核心：基底金額 (已結算的錢)
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState(null); // 核心：本次工作階段開始時間

  const [showSettings, setShowSettings] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const [showStickyNote, setShowStickyNote] = useState(false);
  const [stickyPos, setStickyPos] = useState({ x: window.innerWidth - 320, y: 80 }); 
  const [todos, setTodos] = useState([]);
  const [ringingAlarm, setRingingAlarm] = useState(null);
  const [offlineData, setOfflineData] = useState(null);

  const [config, setConfig] = useState({
    hourlyRate: 200,     
    targetAmount: 1000,  
    initialAmount: 0,    
    themeColor: THEMES[0].color, 
    activeThemeId: THEMES[0].id, 
    showSeconds: true,
    showDate: true,
    fontFamily: 'font-sans',
  });

  const [tempConfig, setTempConfig] = useState({...config});
  const [inputErrors, setInputErrors] = useState({});

  const STORAGE_KEY = 'salary-clock-v3-diff-calc'; // 更新 key 以避免舊邏輯衝突

  // --- 初始化：從 LocalStorage 讀取狀態 ---
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
        try {
            const parsed = JSON.parse(savedState);
            
            if (parsed.config) setConfig(parsed.config);
            if (parsed.todos) setTodos(parsed.todos);
            if (parsed.stickyPos) setStickyPos(parsed.stickyPos);
            if (parsed.showStickyNote !== undefined) setShowStickyNote(parsed.showStickyNote);
            
            // 恢復金錢相關狀態
            setBaseMoney(parsed.baseMoney || 0);
            
            // 處理「繼續執行」的邏輯
            if (parsed.isRunning && parsed.startTime) {
                setStartTime(parsed.startTime); // 恢復開始時間 (這是關鍵)
                setIsRunning(true);
                
                // 立即計算當前應有的金額，用於顯示歡迎 Toast
                const now = Date.now();
                const sessionDurationSec = (now - parsed.startTime) / 1000;
                const currentSessionEarnings = (sessionDurationSec / 3600) * parsed.config.hourlyRate;
                const totalMoney = (parsed.baseMoney || 0) + currentSessionEarnings;
                
                // 計算「離線期間」賺了多少 (當前總金額 - 上次存檔時的顯示金額)
                // 這裡我們簡單用 (totalMoney - parsed.lastDisplayedMoney) 來估算
                if (parsed.lastDisplayedMoney) {
                    const earnedWhileAway = totalMoney - parsed.lastDisplayedMoney;
                    if (earnedWhileAway > 1) { // 如果大於 1 元才顯示通知
                        setOfflineData({
                            amount: earnedWhileAway,
                            lastLeaveTime: parsed.lastSaveTime, // 雖然不參與計算，但可以用來顯示資訊
                            originalStartTime: parsed.startTime
                        });
                    }
                }
                
                setMoney(totalMoney);
            } else {
                // 暫停狀態
                setMoney(parsed.baseMoney || 0);
                setIsRunning(false);
                setStartTime(null);
            }
            
        } catch (e) {
            console.error("Failed to load state", e);
        }
    } else {
        // 第一次使用，初始化
        setMoney(Number(config.initialAmount));
        setBaseMoney(Number(config.initialAmount));
    }
  }, []);

  // --- 核心邏輯 ---
  // 使用 Ref 保持最新狀態供 Timer 使用
  const stateRef = useRef({ money, baseMoney, startTime, isRunning, config, todos, stickyPos, showStickyNote });
  
  useEffect(() => {
    stateRef.current = { money, baseMoney, startTime, isRunning, config, todos, stickyPos, showStickyNote };
  }, [money, baseMoney, startTime, isRunning, config, todos, stickyPos, showStickyNote]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);
      
      const currentState = stateRef.current;
      
      // 1. 薪水計算 (時差法：現在 - 開始)
      let currentTotalMoney = currentState.money;
      
      if (currentState.isRunning && currentState.startTime) {
          // 核心公式：總金額 = 基底金額 + (經過秒數 / 3600 * 時薪)
          const elapsedSeconds = (now.getTime() - currentState.startTime) / 1000;
          const sessionEarnings = (elapsedSeconds / 3600) * currentState.config.hourlyRate;
          currentTotalMoney = currentState.baseMoney + sessionEarnings;
          
          if (currentTotalMoney >= currentState.config.targetAmount) {
            setIsRunning(false);
            setShowCelebration(true);
            setStartTime(null);
            setBaseMoney(currentState.config.targetAmount); // 結算
            currentTotalMoney = currentState.config.targetAmount;
          }
          
          setMoney(currentTotalMoney);
      }

      // 2. 存檔
      const savePacket = {
          baseMoney: currentState.baseMoney, // 存基底
          money: currentTotalMoney, // 僅供參考與 Toast 計算
          lastDisplayedMoney: currentTotalMoney, // 用於計算離線收益差異
          isRunning: currentState.isRunning && currentTotalMoney < currentState.config.targetAmount, 
          startTime: currentState.startTime, // 存開始時間
          config: currentState.config,
          todos: currentState.todos,
          lastSaveTime: now.getTime(),
          stickyPos: currentState.stickyPos,
          showStickyNote: currentState.showStickyNote,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savePacket));

      // 3. 鬧鐘檢查
      const nowTime = now.getTime();
      const triggeredTodo = currentState.todos.find(t => 
          t.alarmTime && !t.completed && !t.alarmTriggered && t.alarmTime <= nowTime
      );

      if (triggeredTodo) {
          setRingingAlarm(triggeredTodo);
          setTodos(prevTodos => prevTodos.map(t => 
              t.id === triggeredTodo.id ? { ...t, alarmTriggered: true } : t
          ));
      }

    }, 1000); // 這裡的頻率只影響「畫面更新」頻率，不影響金額準確度

    return () => clearInterval(timer);
  }, []); 

  // --- 按鈕事件處理 ---
  const handleToggleRun = () => {
      if (!isRunning) {
          // 開始：記錄現在時間為 StartTime
          setStartTime(Date.now());
          setIsRunning(true);
      } else {
          // 暫停：結算目前賺的錢進 BaseMoney
          setBaseMoney(money);
          setStartTime(null);
          setIsRunning(false);
      }
  };

  const handleForceRefresh = () => {
    if (window.confirm('確定要強制重新載入頁面嗎？目前的計數狀態可能會重置。')) {
      window.location.reload();
    }
  };

  const handleConfigSave = () => {
    const errors = {};
    if (tempConfig.hourlyRate < 0) errors.hourlyRate = "老闆，薪水不能是負的！";
    if (tempConfig.targetAmount <= 0) errors.targetAmount = "目標要大於 0 才有動力！";
    if (tempConfig.initialAmount < 0) errors.initialAmount = "初始金額不能小於 0。";

    if (Object.keys(errors).length > 0) {
      setInputErrors(errors);
      return;
    }

    setConfig(tempConfig);
    
    // 如果修改了「初始金額」，這會改變 BaseMoney
    if (tempConfig.initialAmount !== config.initialAmount) {
        const newInitial = Number(tempConfig.initialAmount);
        setBaseMoney(newInitial);
        setMoney(newInitial);
        // 如果正在跑，需要重設開始時間，不然會加上舊的時間差
        if (isRunning) {
            setStartTime(Date.now());
        }
    }
    
    // 強制存檔更新
    setTimeout(() => {
        const currentState = stateRef.current;
        // 這裡的邏輯稍微複雜，為了確保設定變更後存檔正確
        // 我們依賴下一次的 interval 存檔即可，這裡主要更新 state
    }, 0);
    
    if (money < tempConfig.targetAmount) {
        setShowCelebration(false);
    }

    setShowSettings(false);
    setInputErrors({});
  };

  const handleReset = () => {
    const resetMoney = Number(config.initialAmount);
    setMoney(resetMoney);
    setBaseMoney(resetMoney);
    setIsRunning(false);
    setStartTime(null);
    setShowCelebration(false);
    
    // 清除 LocalStorage
    localStorage.removeItem(STORAGE_KEY);
  };

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const percentage = (money / config.targetAmount) * 100;
  
  const dateString = time.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const handleThemeChange = (theme) => {
    setTempConfig({
      ...tempConfig,
      themeColor: theme.color,
      activeThemeId: theme.id
    });
  };

  return (
    <div className={`h-screen w-screen bg-gray-50 text-gray-800 flex flex-col items-center justify-center p-4 relative overflow-hidden ${config.fontFamily}`}>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Playfair+Display:wght@400;700&family=Space+Mono:wght@400;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap'); 
        
        .font-digital { font-family: 'Orbitron', sans-serif; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-mono { font-family: 'Space Mono', monospace; }
        .font-handwriting { font-family: 'Caveat', cursive; }

        @keyframes flipDownTop {
          0% { transform: rotateX(0deg); }
          100% { transform: rotateX(-90deg); }
        }
        @keyframes flipDownBottom {
          0% { transform: rotateX(90deg); }
          100% { transform: rotateX(0deg); }
        }
        @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        @keyframes bounceShort {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        @keyframes dropCoin {
          0% { transform: translateY(-150px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(250px) rotate(360deg); opacity: 0; }
        }

        .animate-flip-down-top { animation: flipDownTop 0.5s ease-in forwards; transform-origin: bottom; }
        .animate-flip-down-bottom { animation: flipDownBottom 0.5s ease-out 0.5s forwards; transform-origin: top; }
        .animate-wiggle { animation: wiggle 0.5s ease-in-out infinite; }
        .animate-bounce-short { animation: bounceShort 0.5s ease-in-out; }
        .animate-drop-coin { animation: dropCoin 2.5s infinite linear; }
        
        .perspective-container { perspective: 1000px; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>

      <PiggyBankBackground isActive={isRunning} themeColor={config.themeColor} />

      <div 
        className="absolute top-[-20%] left-[-20%] w-[60vw] h-[60vw] rounded-full blur-[120px] opacity-15 pointer-events-none z-0"
        style={{ backgroundColor: config.themeColor }}
      ></div>

      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-50 flex flex-col gap-3 items-end">
        <button 
          onClick={() => {
              setTempConfig({...config});
              setShowSettings(true);
          }}
          className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all text-gray-500 hover:text-gray-800 border border-gray-100"
          title="設定"
        >
          <Settings size={24} />
        </button>

        <button 
          onClick={() => setShowStickyNote(!showStickyNote)}
          className={`p-3 rounded-full shadow-md hover:shadow-lg transition-all border border-yellow-200 text-yellow-700 ${showStickyNote ? 'bg-yellow-200 rotate-12' : 'bg-yellow-100 hover:bg-yellow-200'}`}
          title="待辦便利貼"
        >
          <StickyNote size={24} />
        </button>
      </div>
      
      <StickyNotePad 
        isOpen={showStickyNote} 
        onClose={() => setShowStickyNote(false)} 
        todos={todos} 
        setTodos={setTodos}
        themeColor={config.themeColor}
        pos={stickyPos}
        setPos={setStickyPos}
      />

      {ringingAlarm && (
          <AlarmModal 
            alarm={ringingAlarm} 
            onClose={() => setRingingAlarm(null)} 
          />
      )}

      {offlineData && (
          <WelcomeBackToast 
             earnedAmount={offlineData.amount}
             lastLeaveTime={offlineData.lastLeaveTime}
             originalStartTime={offlineData.originalStartTime}
             onClose={() => setOfflineData(null)} 
          />
      )}

      <div className="w-full max-w-3xl bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/60 p-6 sm:p-10 flex flex-col gap-6 relative z-10 transition-all duration-300">
        
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-gray-500 mb-1">
               <Clock size={18} />
               <span className="font-bold tracking-wide text-xs uppercase">Work Timer</span>
            </div>
            {config.showDate && (
              <h2 className="text-gray-500 text-sm font-medium flex items-center gap-1">
                <CalendarIcon size={14} /> {dateString}
              </h2>
            )}
          </div>
        </div>

        <div className="flex justify-center items-end py-2 sm:py-6 select-none">
          <FlipCard number={hours} label="HOURS" themeColor={config.themeColor} fontClass={config.fontFamily} />
          <div className="text-3xl sm:text-5xl font-bold text-gray-400/50 pb-8 sm:pb-12 mx-0.5 sm:mx-1 animate-pulse">:</div>
          <FlipCard number={minutes} label="MINUTES" themeColor={config.themeColor} fontClass={config.fontFamily} />
          
          {config.showSeconds && (
            <>
              <div className="text-3xl sm:text-5xl font-bold text-gray-400/50 pb-8 sm:pb-12 mx-0.5 sm:mx-1 animate-pulse">:</div>
              <FlipCard number={seconds} label="SECONDS" themeColor={config.themeColor} fontClass={config.fontFamily} />
            </>
          )}
        </div>

        <div className="flex flex-col gap-2 w-full">
            <div className="flex justify-between items-end px-1">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Earnings Progress</span>
                <span className="text-xs font-medium text-gray-400">Target: ${config.targetAmount}</span>
            </div>
            
            <div className="h-10 sm:h-12 w-full bg-gray-100/80 rounded-full overflow-hidden shadow-inner relative border border-gray-200">
                <div 
                  className="h-full transition-all duration-500 ease-out flex items-center justify-end pr-3 relative"
                  style={{ 
                    width: `${Math.min(100, percentage)}%`, 
                    backgroundColor: config.themeColor,
                    minWidth: money > 0 ? '4rem' : '0' 
                  }}
                >
                    {money > 0 && (
                        <span className="font-bold text-white whitespace-nowrap drop-shadow-md flex items-center gap-1 animate-in fade-in slide-in-from-left-2 duration-300">
                            <span className="text-sm opacity-80">$</span>
                            <span className="text-lg sm:text-xl">{money.toFixed(2)}</span>
                        </span>
                    )}
                </div>

                {money === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm font-medium italic">
                        Ready to start earning?
                    </div>
                )}
            </div>
        </div>

        <div className="flex flex-col gap-4 mt-2">
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleToggleRun}
                disabled={money >= config.targetAmount}
                className={`flex-1 py-3 sm:py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 max-w-[200px]
                    ${money >= config.targetAmount ? 'bg-gray-400 cursor-not-allowed' : 'hover:shadow-xl hover:-translate-y-1'}`}
                style={{ backgroundColor: money >= config.targetAmount ? undefined : config.themeColor }}
              >
                {isRunning ? <><Pause size={20} /> 暫停</> : <><Play size={20} /> 開始賺錢</>}
              </button>
              
              <button
                onClick={handleReset}
                className="px-4 py-3 sm:py-4 rounded-xl bg-white border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-all active:scale-95 shadow-sm hover:shadow-md flex items-center justify-center"
                title="重置"
              >
                <RefreshCw size={20} />
              </button>
            </div>
        </div>

      </div>

      <button 
        onClick={handleForceRefresh}
        className="fixed bottom-4 left-4 p-2 bg-gray-200/50 hover:bg-gray-300 rounded-full text-gray-500 transition-colors z-50 opacity-50 hover:opacity-100"
        title="強制重新載入頁面 (Ctrl+F5)"
      >
        <RotateCcw size={16} />
      </button>

      {showSettings && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0 z-10">
              <h3 className="font-bold text-lg text-gray-800">儀表板設定</h3>
              <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-4 pb-4 border-b border-gray-100">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Money Settings</h4>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-600">時薪 (Hourly Rate)</label>
                    <input
                    type="number"
                    value={tempConfig.hourlyRate}
                    onChange={(e) => setTempConfig({...tempConfig, hourlyRate: Number(e.target.value)})}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500 transition-colors"
                    />
                    {inputErrors.hourlyRate && <p className="text-red-500 text-xs">{inputErrors.hourlyRate}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-bold text-gray-600">目標金額</label>
                        <input
                        type="number"
                        value={tempConfig.targetAmount}
                        onChange={(e) => setTempConfig({...tempConfig, targetAmount: Number(e.target.value)})}
                        className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-bold text-gray-600">初始金額</label>
                        <input
                        type="number"
                        value={tempConfig.initialAmount}
                        onChange={(e) => setTempConfig({...tempConfig, initialAmount: Number(e.target.value)})}
                        className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                        />
                    </div>
                </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Theme & Style</h4>
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-600">選擇主題</label>
                    <div className="grid grid-cols-3 gap-3">
                        {THEMES.map(theme => (
                            <button
                                key={theme.id}
                                onClick={() => handleThemeChange(theme)}
                                className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all hover:scale-105 active:scale-95 group ${tempConfig.activeThemeId === theme.id ? 'border-gray-800 ring-2 ring-gray-200 ring-offset-2' : 'border-transparent'}`}
                            >
                                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110" style={theme.previewStyle}></div>
                                {tempConfig.activeThemeId === theme.id && (
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                        <div className="bg-white rounded-full p-1 shadow-sm">
                                            <Check size={12} className="text-black" />
                                        </div>
                                    </div>
                                )}
                                <div className="absolute bottom-0 inset-x-0 bg-black/50 p-1 text-center">
                                    <span className="text-[10px] text-white font-medium truncate block">{theme.name}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-600">字體風格</label>
                    <select 
                        value={tempConfig.fontFamily}
                        onChange={(e) => setTempConfig({...tempConfig, fontFamily: e.target.value})}
                        className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                    >
                        <option value="font-sans">Modern (預設黑體)</option>
                        <option value="font-serif">Elegant (質感襯線)</option>
                        <option value="font-mono">Code (工程師等寬)</option>
                        <option value="font-digital">Cyber (未來數位)</option>
                    </select>
                 </div>

                 <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">顯示秒數</span>
                    <button 
                        onClick={() => setTempConfig({...tempConfig, showSeconds: !tempConfig.showSeconds})}
                        className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${tempConfig.showSeconds ? 'bg-green-500' : 'bg-gray-300'}`}
                    >
                        <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${tempConfig.showSeconds ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </button>
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">顯示日期</span>
                    <button 
                        onClick={() => setTempConfig({...tempConfig, showDate: !tempConfig.showDate})}
                        className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${tempConfig.showDate ? 'bg-green-500' : 'bg-gray-300'}`}
                    >
                        <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${tempConfig.showDate ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </button>
                 </div>
              </div>

            </div>
            
            <div className="p-6 pt-0">
              <button
                onClick={handleConfigSave}
                className="w-full py-3 rounded-xl font-bold text-white shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{ backgroundColor: tempConfig.themeColor }}
              >
                <Check size={20} /> 儲存設定
              </button>
            </div>
          </div>
        </div>
      )}

      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-white/30 backdrop-blur-sm pointer-events-auto" onClick={() => setShowCelebration(false)}></div>
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center transform animate-bounce pointer-events-auto border-4 border-yellow-400">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">目標達成！</h2>
            <p className="text-gray-600 mb-6 font-bold text-xl">已存入 ${config.targetAmount.toFixed(0)}</p>
            <button 
              onClick={() => setShowCelebration(false)}
              className="px-6 py-2 bg-gray-800 text-white rounded-full font-bold hover:bg-gray-700 transition-colors"
            >
              太棒了！關閉
            </button>
          </div>
        </div>
      )}

    </div>
  );
}