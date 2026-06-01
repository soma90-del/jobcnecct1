import { useState } from 'react';
import { Topbar, PageContent } from '../../components/common';

const CONVERSATIONS = [
  { id: 1, name: 'Tech Solutions', role: 'Recruiter', initials: 'TS', color: 'bg-blue-100 text-blue-600', unread: 2, lastMsg: "We're interested in your profile...", time: '10:30' },
  { id: 2, name: 'Innoatech', role: 'HR Manager', initials: 'IN', color: 'bg-green-100 text-green-600', unread: 0, lastMsg: 'Thank you for your application!', time: 'Yesterday' },
  { id: 3, name: 'OCP Group', role: 'Recruiter', initials: 'OC', color: 'bg-purple-100 text-purple-600', unread: 1, lastMsg: 'Can we schedule an interview?', time: '2 days' },
];

const MESSAGES_MAP = {
  1: [
    { id: 1, sent: false, text: "Hello Ahmed! We came across your profile on JobConnect and we're very impressed by your skills.", time: '10:25' },
    { id: 2, sent: false, text: "We'd love to schedule an interview for the Web Developer Intern position. Are you available this week?", time: '10:26' },
    { id: 3, sent: true, text: 'Thank you so much! I\'m very interested in the opportunity and I\'m available any day this week.', time: '10:28' },
    { id: 4, sent: true, text: 'Could we schedule it for Thursday or Friday afternoon?', time: '10:28' },
    { id: 5, sent: false, text: 'Perfect! Thursday at 2PM works great for us. We\'ll send the Google Meet link shortly.', time: '10:30' },
  ],
  2: [
    { id: 1, sent: false, text: 'Hi Ahmed, thank you for applying to our Data Analyst Intern position!', time: 'Yesterday' },
    { id: 2, sent: true, text: 'Thank you for the opportunity! I am really excited about this role.', time: 'Yesterday' },
    { id: 3, sent: false, text: 'Thank you for your application!', time: 'Yesterday' },
  ],
  3: [
    { id: 1, sent: false, text: 'Hello Ahmed! We reviewed your profile and we\'re interested in your background.', time: '2 days ago' },
    { id: 2, sent: false, text: 'Can we schedule an interview for the Electromechanics Technician role?', time: '2 days ago' },
  ],
};

export default function StudentMessages() {
  const [activeConv, setActiveConv] = useState(CONVERSATIONS[0]);
  const [messages, setMessages] = useState(MESSAGES_MAP[1]);
  const [input, setInput] = useState('');

  const selectConv = (conv) => {
    setActiveConv(conv);
    setMessages(MESSAGES_MAP[conv.id] || []);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), sent: true, text: input.trim(), time: 'Now' }]);
    setInput('');
  };

  return (
    <>
      <Topbar title="Messages" />
      <div className="p-7 h-[calc(100vh-56px)]">
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex h-full">
          {/* Conversation list */}
          <div className="w-72 border-r border-slate-200 flex flex-col flex-shrink-0">
            <div className="p-3 border-b border-slate-200">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 h-9">
                <span className="text-slate-400 text-sm">🔍</span>
                <input className="flex-1 text-xs outline-none bg-transparent placeholder-slate-400" placeholder="Search messages..." />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {CONVERSATIONS.map(conv => (
                <div key={conv.id}
                  onClick={() => selectConv(conv)}
                  className={`flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 cursor-pointer transition-colors ${activeConv.id === conv.id ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${conv.color}`}>{conv.initials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-semibold text-sm text-slate-800">{conv.name}</span>
                      <span className="text-[10px] text-slate-400">{conv.time}</span>
                    </div>
                    <div className="text-xs text-slate-400 truncate">{conv.lastMsg}</div>
                  </div>
                  {conv.unread > 0 && (
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0">{conv.unread}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Chat area */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Chat header */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${activeConv.color}`}>{activeConv.initials}</div>
              <div>
                <div className="font-semibold text-sm text-slate-900">{activeConv.name}</div>
                <div className="text-xs text-slate-400">{activeConv.role} · Usually responds in 1hr</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[68%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.sent ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-slate-100 text-slate-800 rounded-bl-sm'}`}>
                    {msg.text}
                    <div className={`text-[10px] mt-1 ${msg.sent ? 'text-blue-200' : 'text-slate-400'}`}>{msg.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-slate-200 flex items-end gap-3">
              <textarea
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none resize-none focus:border-blue-400 transition-colors leading-relaxed max-h-28"
                placeholder="Type a message..."
                rows={1}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              />
              <button
                onClick={sendMessage}
                className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 transition-colors flex-shrink-0"
              >➤</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
