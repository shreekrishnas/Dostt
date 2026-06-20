import React, { useState, useEffect, useCallback } from 'react';

const COLORS = {
  primary: '#7C3AED',
  deep: '#2D1B69',
  soft: '#F3F0FF',
  white: '#FFFFFF',
  green: '#22C55E',
  gray: '#6B7280',
  border: '#E9E3FF',
};

const circles = [
  { id: 1, topic: 'Late Night Thoughts 🌙', host: 'Priya S.', count: 23, mode: 'video' },
  { id: 2, topic: 'Career Anxiety Talk 💼', host: 'Arjun K.', count: 15, mode: 'audio' },
  { id: 3, topic: 'Evening Unwind 🎶', host: 'Sneha R.', count: 31, mode: 'video' },
];

const participants = [
  { name: 'Rohan', speaking: false, muted: true, active: true },
  { name: 'Meera', speaking: false, muted: false, active: true },
  { name: 'Arjun', speaking: false, muted: true, active: false },
  { name: 'Sneha', speaking: false, muted: false, active: true },
  { name: 'Kavya', speaking: false, muted: true, active: false },
  { name: 'Amit', speaking: false, muted: false, active: false },
  { name: 'Neha', speaking: false, muted: true, active: true },
  { name: 'Vikram', speaking: false, muted: false, active: false },
];

const chatMessages = [
  { name: 'Rohan', text: 'Same here, nights are the hardest' },
  { name: 'Meera', text: 'I feel so seen right now 💜' },
];

const avatarColors = ['#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444', '#8B5CF6', '#06B6D4'];

function Avatar({ name, size = 48, showLive = false, showSpeaking = false, colorIndex = 0 }) {
  const initial = name ? name[0].toUpperCase() : '?';
  const bg = avatarColors[colorIndex % avatarColors.length];
  return (
    <div className="relative inline-flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      {showLive && (
        <div className="absolute inset-0 rounded-full animate-pulse-ring" style={{ border: `3px solid ${COLORS.green}` }} />
      )}
      {showSpeaking && (
        <div className="absolute inset-0 rounded-full animate-pulse-ring" style={{ border: `3px solid ${COLORS.primary}` }} />
      )}
      <div
        className="rounded-full flex items-center justify-center text-white font-semibold"
        style={{ width: size - 6, height: size - 6, backgroundColor: bg, fontSize: size * 0.38 }}
      >
        {initial}
      </div>
    </div>
  );
}

function Waveform() {
  return (
    <div className="flex items-end gap-[2px]" style={{ height: 20 }}>
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="waveform-bar rounded-full" style={{ width: 3, backgroundColor: COLORS.primary, minHeight: 4 }} />
      ))}
    </div>
  );
}

function NavBar({ active = 'home' }) {
  return (
    <div className="flex items-center justify-around py-3 px-4" style={{ backgroundColor: COLORS.deep }}>
      {[
        { key: 'home', icon: '🏠', label: 'Home' },
        { key: 'search', icon: '🔍', label: 'Search' },
        { key: 'profile', icon: '👤', label: 'Profile' },
      ].map(item => (
        <div key={item.key} className="flex flex-col items-center gap-1 cursor-pointer">
          <span className="text-lg">{item.icon}</span>
          <span className="text-xs" style={{ color: item.key === active ? COLORS.primary : 'rgba(255,255,255,0.5)', fontWeight: item.key === active ? 600 : 400 }}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// Screen 1 — Home Feed
function HomeFeed({ onJoin }) {
  return (
    <div className="animate-fade-in flex flex-col min-h-screen" style={{ backgroundColor: COLORS.soft }}>
      <div className="flex-1 overflow-y-auto pb-4">
        <div className="px-5 pt-6 pb-2">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold" style={{ color: COLORS.deep }}>Hey Anuraj 👻</h1>
            <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>🔥 3-day streak</span>
          </div>
        </div>
        <div className="px-5 pt-4 pb-3">
          <h2 className="text-lg font-semibold" style={{ color: COLORS.deep }}>Circles Live Now ✨</h2>
        </div>
        <div className="px-5 flex flex-col gap-3">
          {circles.map((circle, idx) => (
            <div
              key={circle.id}
              className="flex items-center gap-3 p-4 rounded-2xl"
              style={{ backgroundColor: COLORS.white, border: `1px solid ${COLORS.border}`, boxShadow: '0 2px 12px rgba(124, 58, 237, 0.08)' }}
            >
              <Avatar name={circle.host.split(' ')[0]} size={48} showLive colorIndex={idx} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: COLORS.deep }}>{circle.topic}</p>
                <p className="text-xs mt-0.5" style={{ color: COLORS.gray }}>Hosted by {circle.host}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white animate-pulse-live" style={{ backgroundColor: '#EF4444', fontSize: 10 }}>
                    ● LIVE
                  </span>
                  <span className="text-xs" style={{ color: COLORS.gray }}>{circle.count} people inside</span>
                </div>
              </div>
              <button
                onClick={() => onJoin(circle)}
                className="px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer transition-transform active:scale-95"
                style={{ backgroundColor: COLORS.primary }}
              >
                Join
              </button>
            </div>
          ))}
        </div>
      </div>
      <NavBar active="home" />
    </div>
  );
}

// Screen 2 — Circle Preview
function CirclePreview({ circle, onRequestJoin, onBack }) {
  const hostName = circle.host.split(' ')[0];
  const taglines = {
    'Priya': "I've been through lonely nights too. Let's talk. 💜",
    'Arjun': "Career confusion is real. Let's figure it out together. 💼",
    'Sneha': "Music heals. Come vibe with us tonight. 🎶",
  };
  return (
    <div className="animate-fade-in flex flex-col min-h-screen" style={{ backgroundColor: COLORS.soft }}>
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 pt-4">
          <button onClick={onBack} className="flex items-center gap-1 text-sm font-medium cursor-pointer" style={{ color: COLORS.deep }}>
            ← Back
          </button>
        </div>
        <div className="flex flex-col items-center pt-6 px-5">
          <Avatar name={hostName} size={80} showLive colorIndex={circles.indexOf(circle)} />
          <h2 className="text-xl font-bold mt-3" style={{ color: COLORS.deep }}>{circle.host}</h2>
          <p className="text-sm text-center mt-1 px-4" style={{ color: COLORS.gray }}>
            {taglines[hostName] || "Let's connect and share. 💜"}
          </p>
          <div className="mt-5 w-full p-4 rounded-2xl text-center" style={{ backgroundColor: COLORS.white, border: `1px solid ${COLORS.border}` }}>
            <p className="font-semibold" style={{ color: COLORS.deep }}>{circle.topic}</p>
          </div>
          <div className="flex items-center mt-5">
            <div className="flex -space-x-2">
              {['P', 'R', 'M', 'A', 'S', 'K'].map((initial, i) => (
                <div key={i} className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2" style={{ backgroundColor: avatarColors[i], borderColor: COLORS.soft, zIndex: 6 - i }}>
                  {initial}
                </div>
              ))}
            </div>
            <span className="ml-2 text-sm" style={{ color: COLORS.gray }}>+{circle.count - 6} others</span>
          </div>
          <div className="mt-5 w-full p-3 rounded-xl text-center text-sm" style={{ backgroundColor: '#EDE9FE', color: COLORS.deep }}>
            A Circle is a live group conversation hosted by a Dostt listener. Talk, listen, and play together.
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="px-3 py-1.5 rounded-full text-sm font-medium" style={{ backgroundColor: COLORS.white, border: `1px solid ${COLORS.border}`, color: COLORS.deep }}>
              {circle.mode === 'video' ? '🎥 Video' : '🎙️ Audio'}
            </span>
          </div>
        </div>
      </div>
      <div className="px-5 pb-6 pt-4">
        <button
          onClick={onRequestJoin}
          className="w-full py-3.5 rounded-xl text-white font-semibold text-base cursor-pointer transition-transform active:scale-[0.98]"
          style={{ backgroundColor: COLORS.primary }}
        >
          Request to Join
        </button>
      </div>
    </div>
  );
}

// Screen 3 — Waiting / Host Approval
function WaitingScreen({ onApproved }) {
  const [phase, setPhase] = useState('waiting');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('host'), 2000);
    const t2 = setTimeout(() => setPhase('accepted'), 3500);
    const t3 = setTimeout(() => onApproved(), 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onApproved]);

  if (phase === 'waiting') {
    return (
      <div className="animate-fade-in flex flex-col items-center justify-center min-h-screen px-5" style={{ backgroundColor: COLORS.soft }}>
        <div className="text-6xl animate-float">👻</div>
        <p className="text-base font-semibold mt-6 text-center" style={{ color: COLORS.deep }}>
          Request sent! Waiting for the host to let you in...
        </p>
        <div className="flex gap-1 mt-4">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-2.5 h-2.5 rounded-full animate-pulse-live" style={{ backgroundColor: COLORS.primary, animationDelay: `${i * 0.3}s` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in flex flex-col items-center justify-center min-h-screen px-5" style={{ backgroundColor: COLORS.soft }}>
      <div className="animate-slide-down w-full max-w-sm p-5 rounded-2xl" style={{ backgroundColor: COLORS.white, boxShadow: '0 4px 24px rgba(124, 58, 237, 0.15)' }}>
        <p className="text-base font-semibold mb-4" style={{ color: COLORS.deep }}>Anuraj wants to join your Circle</p>
        <div className="flex items-center gap-3 mb-5">
          <Avatar name="Anuraj" size={44} colorIndex={2} />
          <div>
            <p className="font-semibold text-sm" style={{ color: COLORS.deep }}>Anuraj</p>
            <p className="text-xs" style={{ color: COLORS.gray }}>Wants to join</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            className="flex-1 py-2.5 rounded-xl text-white font-semibold text-sm transition-all"
            style={{ backgroundColor: phase === 'accepted' ? COLORS.green : COLORS.primary, transform: phase === 'accepted' ? 'scale(1.05)' : 'scale(1)' }}
          >
            Accept ✅
          </button>
          <button className="flex-1 py-2.5 rounded-xl font-semibold text-sm" style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}>
            Decline ❌
          </button>
        </div>
      </div>
      <p className="text-xs mt-4" style={{ color: COLORS.gray }}>Host's View</p>
    </div>
  );
}

// Screen 4 — Inside the Circle
function InsideCircle({ circle, onGame, onLeave }) {
  const [timer, setTimer] = useState(754);
  const [reactions, setReactions] = useState([]);
  const [muted, setMuted] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const handleReaction = (emoji) => {
    const id = Date.now();
    setReactions(prev => [...prev, { id, emoji }]);
    setTimeout(() => setReactions(prev => prev.filter(r => r.id !== id)), 800);
  };

  const hostName = circle.host.split(' ')[0];

  return (
    <div className="animate-fade-in flex flex-col min-h-screen" style={{ backgroundColor: COLORS.deep }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <p className="text-sm font-semibold text-white truncate flex-1">{circle.topic}</p>
        <div className="flex items-center gap-2 ml-2">
          <span className="text-xs text-white/60">{formatTime(timer)}</span>
          <span className="px-2 py-0.5 rounded-full text-xs font-semibold text-white animate-pulse-live" style={{ backgroundColor: '#EF4444', fontSize: 10 }}>LIVE</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
        {/* Host */}
        <div className="flex flex-col items-center mb-5">
          <Avatar name={hostName} size={72} showSpeaking colorIndex={circles.indexOf(circle)} />
          <p className="text-white font-semibold text-sm mt-2">{hostName}</p>
          <span className="px-2 py-0.5 rounded-full text-xs mt-1" style={{ backgroundColor: COLORS.primary, color: 'white', fontSize: 10 }}>HOST</span>
        </div>

        {/* Participants grid */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {participants.map((p, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="relative">
                <Avatar name={p.name} size={44} colorIndex={i + 1} />
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: p.muted ? '#6B7280' : COLORS.green, fontSize: 8 }}>
                  {p.muted ? '🔇' : '🎤'}
                </div>
              </div>
              <span className="text-white/70 text-xs">{p.name}</span>
              {p.active && <Waveform />}
            </div>
          ))}
        </div>

        {/* Chat */}
        <div className="flex flex-col gap-2 mb-4">
          {chatMessages.map((msg, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-xs font-semibold" style={{ color: COLORS.primary }}>{msg.name}:</span>
              <span className="text-xs text-white/80">{msg.text}</span>
            </div>
          ))}
        </div>

        {/* Emoji reactions */}
        <div className="relative">
          <div className="flex items-center gap-3 justify-center py-2">
            {['❤️', '👏', '💜', '😊'].map(emoji => (
              <button
                key={emoji}
                onClick={() => handleReaction(emoji)}
                className="text-xl cursor-pointer transition-transform active:scale-125 hover:scale-110"
              >
                {emoji}
              </button>
            ))}
          </div>
          {reactions.map(r => (
            <span key={r.id} className="absolute animate-float-up text-2xl" style={{ left: '50%', bottom: '100%' }}>
              {r.emoji}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex items-center justify-around py-4 px-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={() => setMuted(!muted)} className="flex flex-col items-center gap-1 cursor-pointer">
          <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: muted ? 'rgba(255,255,255,0.1)' : COLORS.primary }}>
            <span className="text-lg">{muted ? '🔇' : '🎤'}</span>
          </div>
          <span className="text-xs text-white/50">{muted ? 'Unmute' : 'Mute'}</span>
        </button>

        {circle.mode === 'video' && (
          <button onClick={() => setCameraOn(!cameraOn)} className="flex flex-col items-center gap-1 cursor-pointer">
            <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: cameraOn ? COLORS.primary : 'rgba(255,255,255,0.1)' }}>
              <span className="text-lg">{cameraOn ? '🎥' : '📷'}</span>
            </div>
            <span className="text-xs text-white/50">{cameraOn ? 'Cam On' : 'Cam Off'}</span>
          </button>
        )}

        <button onClick={onGame} className="flex flex-col items-center gap-1 cursor-pointer">
          <div className="w-11 h-11 rounded-full flex items-center justify-center animate-glow" style={{ backgroundColor: COLORS.primary }}>
            <span className="text-lg">🎮</span>
          </div>
          <span className="text-xs font-semibold" style={{ color: COLORS.primary }}>Game</span>
        </button>

        <button onClick={onLeave} className="flex flex-col items-center gap-1 cursor-pointer">
          <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(239,68,68,0.2)' }}>
            <span className="text-lg">📞</span>
          </div>
          <span className="text-xs" style={{ color: '#EF4444' }}>Leave</span>
        </button>
      </div>
    </div>
  );
}

// Screen 5 — Game: Two Truths and a Lie
function GameScreen({ onBack, onLeave }) {
  const [selected, setSelected] = useState(null);
  const statements = [
    { id: 1, text: "I once traveled solo to Manali 🏔️" },
    { id: 2, text: "I can cook Maggi in exactly 2 minutes ⏱️" },
    { id: 3, text: "I've never watched a Bollywood movie 🎬" },
  ];
  const [truth1, setTruth1] = useState('');
  const [truth2, setTruth2] = useState('');
  const [lie, setLie] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="animate-slide-up flex flex-col min-h-screen" style={{ backgroundColor: 'rgba(45, 27, 105, 0.95)' }}>
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="text-sm font-medium text-white/70 cursor-pointer">← Back to Circle</button>
          <button onClick={onLeave} className="text-sm font-medium cursor-pointer" style={{ color: '#EF4444' }}>Leave</button>
        </div>

        <div className="text-center mb-5">
          <h2 className="text-xl font-bold text-white">🎮 Game Time</h2>
          <p className="text-white/70 text-sm mt-1">Two Truths and a Lie</p>
          <p className="text-white/50 text-xs mt-1">Guess which one is the lie!</p>
        </div>

        <div className="p-4 rounded-2xl mb-5" style={{ backgroundColor: 'rgba(124, 58, 237, 0.2)', border: `1px solid ${COLORS.border}30` }}>
          <p className="text-sm font-semibold text-white mb-3">Priya says:</p>
          <div className="flex flex-col gap-2.5">
            {statements.map(s => (
              <button
                key={s.id}
                onClick={() => setSelected(s.id)}
                className="w-full text-left p-3 rounded-xl text-sm font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: selected === s.id ? COLORS.primary : 'rgba(255,255,255,0.08)',
                  color: selected === s.id ? 'white' : 'rgba(255,255,255,0.85)',
                  border: selected === s.id ? `2px solid ${COLORS.primary}` : '2px solid transparent',
                }}
              >
                {selected === s.id && <span className="mr-2">✓</span>}
                {s.id}. {s.text}
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <div className="animate-fade-in p-4 rounded-2xl mb-5" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
            <p className="text-sm font-semibold text-white mb-2">Results so far</p>
            <div className="flex flex-col gap-2">
              {[
                { id: 1, pct: 18 },
                { id: 2, pct: 14 },
                { id: 3, pct: 68 },
              ].map(r => (
                <div key={r.id} className="flex items-center gap-2">
                  <span className="text-xs text-white/60 w-5">#{r.id}</span>
                  <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${r.pct}%`, backgroundColor: r.id === 3 ? COLORS.primary : 'rgba(124, 58, 237, 0.4)' }} />
                  </div>
                  <span className="text-xs text-white/60">{r.pct}%</span>
                </div>
              ))}
            </div>
            <p className="text-xs mt-2" style={{ color: COLORS.primary }}>68% think #3 is the lie</p>
          </div>
        )}

        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
          <p className="text-sm font-semibold text-white mb-1">Your Turn!</p>
          <p className="text-xs text-white/50 mb-3">Share yours!</p>
          <div className="flex flex-col gap-2.5">
            <input
              type="text"
              placeholder="Truth 1"
              value={truth1}
              onChange={e => setTruth1(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: 'white', border: `1px solid ${COLORS.border}30` }}
            />
            <input
              type="text"
              placeholder="Truth 2"
              value={truth2}
              onChange={e => setTruth2(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: 'white', border: `1px solid ${COLORS.border}30` }}
            />
            <input
              type="text"
              placeholder="Your Lie"
              value={lie}
              onChange={e => setLie(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: 'white', border: `1px solid ${COLORS.border}30` }}
            />
          </div>
          <button
            onClick={() => setSubmitted(true)}
            className="w-full mt-3 py-2.5 rounded-xl text-white font-semibold text-sm cursor-pointer transition-transform active:scale-[0.98]"
            style={{ backgroundColor: COLORS.primary }}
          >
            {submitted ? 'Submitted ✅' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Screen 6 — Wind-down / Exit
function WindDown({ onReminder, onHome }) {
  const [reminderSet, setReminderSet] = useState(false);

  const handleReminder = () => {
    setReminderSet(true);
    setTimeout(() => {
      if (onReminder) onReminder();
    }, 2000);
  };

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const filledDays = [true, false, true, true, false, false, false];

  return (
    <div className="animate-fade-in flex flex-col min-h-screen" style={{ background: 'linear-gradient(180deg, #2D1B69 0%, #7C3AED 100%)' }}>
      <div className="flex-1 overflow-y-auto px-5 pt-8 pb-6 flex flex-col items-center">
        <div className="text-5xl animate-wave mb-4">👻</div>

        <div className="w-full p-4 rounded-2xl text-center mb-5" style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="text-white text-sm italic">
            "That was beautiful tonight. Same time tomorrow? 💜"
          </p>
          <p className="text-white/50 text-xs mt-2">— Priya</p>
        </div>

        <div className="w-full p-4 rounded-2xl mb-4" style={{ backgroundColor: COLORS.white, boxShadow: '0 2px 12px rgba(124, 58, 237, 0.08)' }}>
          <p className="text-sm font-semibold mb-3" style={{ color: COLORS.deep }}>Session Recap</p>
          <div className="flex flex-col gap-2">
            {[
              { icon: '⏱️', text: 'You spent 24 minutes in this Circle' },
              { icon: '💬', text: 'You talked with 19 people' },
              { icon: '🎮', text: 'You played 1 game' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span>{item.icon}</span>
                <span className="text-sm" style={{ color: COLORS.gray }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full p-4 rounded-2xl mb-4" style={{ backgroundColor: COLORS.white, boxShadow: '0 2px 12px rgba(124, 58, 237, 0.08)' }}>
          <p className="text-sm font-semibold mb-3" style={{ color: COLORS.deep }}>🔥 Your streak: 4 days!</p>
          <div className="flex items-center justify-between mb-4">
            {days.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                  style={{
                    backgroundColor: filledDays[i] ? COLORS.primary : COLORS.soft,
                    color: filledDays[i] ? 'white' : COLORS.gray,
                  }}
                >
                  {filledDays[i] ? '✓' : day}
                </div>
                <span className="text-xs" style={{ color: COLORS.gray }}>{day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl animate-glow" style={{ backgroundColor: COLORS.soft }}>
            <span className="text-lg">🏅</span>
            <div>
              <p className="text-sm font-semibold" style={{ color: COLORS.deep }}>New badge: Opening Up</p>
              <p className="text-xs" style={{ color: COLORS.gray }}>Attended 3+ Circles this week</p>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-3 mt-2">
          <button
            onClick={handleReminder}
            className="w-full py-3.5 rounded-xl text-white font-semibold text-sm cursor-pointer transition-transform active:scale-[0.98]"
            style={{ backgroundColor: COLORS.primary }}
          >
            Set Reminder for Tomorrow's Circle
          </button>
          <button
            onClick={onHome}
            className="w-full py-3.5 rounded-xl font-semibold text-sm cursor-pointer transition-transform active:scale-[0.98]"
            style={{ backgroundColor: 'transparent', border: `2px solid rgba(255,255,255,0.4)`, color: 'white' }}
          >
            Back to Home
          </button>
        </div>

        {reminderSet && (
          <div className="animate-toast mt-4 px-4 py-3 rounded-xl" style={{ backgroundColor: COLORS.green, color: 'white' }}>
            <p className="text-sm font-semibold">Reminder set for 10:00 PM tomorrow ✅</p>
          </div>
        )}

        <p className="text-xs mt-8" style={{ color: 'rgba(255,255,255,0.3)' }}>Built by Anuraj</p>
      </div>
    </div>
  );
}

// Main App
export default function DosttCircle() {
  const [screen, setScreen] = useState('home');
  const [activeCircle, setActiveCircle] = useState(null);

  const handleJoin = useCallback((circle) => {
    setActiveCircle(circle);
    setScreen('preview');
  }, []);

  const handleRequestJoin = useCallback(() => {
    setScreen('waiting');
  }, []);

  const handleApproved = useCallback(() => {
    setScreen('inside');
  }, []);

  const handleGame = useCallback(() => {
    setScreen('game');
  }, []);

  const handleLeave = useCallback(() => {
    setScreen('winddown');
  }, []);

  const handleHome = useCallback(() => {
    setScreen('home');
    setActiveCircle(null);
  }, []);

  return (
    <div className="flex justify-center min-h-screen" style={{ backgroundColor: COLORS.soft }}>
      <div className="w-full" style={{ maxWidth: 430 }}>
        {screen === 'home' && <HomeFeed onJoin={handleJoin} />}
        {screen === 'preview' && <CirclePreview circle={activeCircle} onRequestJoin={handleRequestJoin} onBack={handleHome} />}
        {screen === 'waiting' && <WaitingScreen onApproved={handleApproved} />}
        {screen === 'inside' && <InsideCircle circle={activeCircle} onGame={handleGame} onLeave={handleLeave} />}
        {screen === 'game' && <GameScreen onBack={() => setScreen('inside')} onLeave={handleLeave} />}
        {screen === 'winddown' && <WindDown onHome={handleHome} />}
      </div>
    </div>
  );
}
