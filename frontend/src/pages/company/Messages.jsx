import { useState } from 'react';
import { Topbar } from '../../components/common';

const CONVERSATIONS = [
  { id: 1, name: 'Yassine El Amrani', role: 'Applied: Web Developer Intern', initials: 'YA', color: 'bg-blue-100 text-blue-600', unread: 0, lastMsg: "Thank you for the opportunity!", time: 'Now' },
  { id: 2, name: 'Fatima Zahra', role: 'Applied: UI/UX Designer Intern', initials: 'FZ', color: 'bg-teal-100 text-teal-600', unread: 1, lastMsg: 'When is the interview?', time: '1hr' },
  { id: 3, name: 'Omar Berlarbi', role: 'Applied: IT Support Intern', initials: 'OB', color: 'bg-purple-100 text-purple-600', unread: 0, lastMsg: 'I have attached my CV.', time: '3hr' },
];

const MESSAGES_MAP = {
  1: [
    { id: 1, sent: true, text: 'Hello Yassine! We reviewed your profile and we are very impressed with your skills.', time: '9:00' },
    { id: 2, sent: false, text: 'Hello! Thank you so much for reaching out! I am very excited about this opportunity.', time: '9:10' },
    { id: 3, sent: false, text: 'Thank you for the opportunity!', time: '9:11' },
    { id: 4, sent: true, text: 'We would like to schedule a technical interview. Are you available this Thursday at 3PM?', time: '9:15' },
  ],
  2: [
    { id: 1, sent: true, text: 'Hi Fatima! We loved your portfolio. We\'d like to invite you for an interview.', time: '10:00' },
    { id: 2, sent: false, text: 'Thank you so much! I am very interested. When is the interview?', time: '10:30' },
  ],
  3: [
    { id: 1, sent: true, text: 'Hello Omar, thank you for your application for the IT Support role.', time: 'Yesterday' },
    { id: 2, sent: false, text: 'Thank you. I have attached my CV with more details about my experience.', time: 'Yesterday' },
  ],
};

export default function CompanyMessages() {
  const [activeConv, setActiveConv] = useState(CONVERSATIONS[0]);
  const [messages, setMessages] = useState(MESSAGES_MAP[1]);
  const [input, setInput] = useState('');

  const selectConv = (conv) => { setActiveConv(conv); setMessages(MESSAGES_MAP[conv.id] || []); };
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
          <div className="w-72 border-r border-slate-200 flex flex-col flex-shrink-0">
            <div className="p-3 border-b border-slate-200">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 h-9">
                <span className="text-slate-400 text-sm">🔍</span>
                <input className="flex-1 text-xs outline-none bg-transparent placeholder-slate-400" placeholder="Search conversations..." />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {CONVERSATIONS.map(conv => (
                <div key={conv.id} onClick={() => selectConv(conv)}
                  className={`flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 cursor-pointer transition-colors ${activeConv.id === conv.id ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${conv.color}`}>{conv.initials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between mb-0.5">
                      <span className="font-semibold text-sm text-slate-800">{conv.name}</span>
                      <span className="text-[10px] text-slate-400">{conv.time}</span>
                    </div>
                    <div className="text-xs text-slate-400 truncate">{conv.lastMsg}</div>
                  </div>
                  {conv.unread > 0 && <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold">{conv.unread}</div>}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex flex-col min-w-0">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${activeConv.color}`}>{activeConv.initials}</div>
              <div>
                <div className="font-semibold text-sm">{activeConv.name}</div>
                <div className="text-xs text-slate-400">{activeConv.role}</div>
              </div>
            </div>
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
            <div className="px-4 py-3 border-t border-slate-200 flex items-end gap-3">
              <textarea className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none resize-none focus:border-blue-400 transition-colors max-h-28"
                placeholder="Type a message..." rows={1} value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} />
              <button onClick={sendMessage} className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 transition-colors flex-shrink-0">➤</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
