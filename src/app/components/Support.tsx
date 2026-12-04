import { useState } from "react";
import { MessageCircle, HelpCircle, FileText, AlertCircle, Send, X, Check, ChevronDown, ChevronRight } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
  expanded: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'support';
  message: string;
  timestamp: Date;
}

export function Support() {
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [issueSent, setIssueSent] = useState(false);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'support',
      message: 'Hello! How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState("");

  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      question: "How does the enzymatic deinking process work?",
      answer: "The process uses enzymes to break down ink particles from waste paper, making it easier to separate and produce clean substrate for agricultural use.",
      expanded: false
    },
    {
      question: "What types of paper waste can be processed?",
      answer: "We can process most types of printing paper waste, including newspapers, magazines, office paper, and commercial printing materials.",
      expanded: false
    },
    {
      question: "How long does substrate production take?",
      answer: "The complete process from waste collection to finished substrate typically takes 3-5 days, including enzymatic treatment, washing, and drying phases.",
      expanded: false
    },
    {
      question: "What crops grow best on this substrate?",
      answer: "Mushrooms, microgreens, leafy vegetables, and herbs show excellent growth results. Check the Crop Recommendation module for detailed guidance.",
      expanded: false
    },
    {
      question: "How do I place a bulk order?",
      answer: "Visit the Marketplace section, select bulk products, and contact our sales team for custom pricing and delivery arrangements.",
      expanded: false
    },
  ]);

  const toggleFAQ = (index: number) => {
    setFaqs(faqs.map((faq, i) => ({
      ...faq,
      expanded: i === index ? !faq.expanded : faq.expanded
    })));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message || !email) {
      alert("Please fill all fields");
      return;
    }
    setMessageSent(true);
    setTimeout(() => {
      setMessage("");
      setSubject("");
      setEmail("");
      setMessageSent(false);
    }, 3000);
  };

  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      message: chatInput,
      timestamp: new Date()
    };

    setChatMessages([...chatMessages, newMessage]);
    setChatInput("");

    setTimeout(() => {
      const supportReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'support',
        message: "Thank you for your message. Our support team will assist you shortly.",
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, supportReply]);
    }, 1000);
  };

  const handleSubmitIssue = (e: React.FormEvent) => {
    e.preventDefault();
    setIssueSent(true);
    setTimeout(() => {
      setShowIssueForm(false);
      setIssueSent(false);
    }, 2000);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-zinc-900">Customer Support</h1>
        <p className="text-zinc-600 mt-1">Get help and find answers to common questions</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="p-3 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl w-fit mx-auto mb-4">
            <MessageCircle className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-zinc-900 mb-2 text-center">Live Chat</h3>
          <p className="text-sm text-zinc-600 mb-4 text-center">Get instant support from our team</p>
          <button
            onClick={() => setShowChat(true)}
            className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg"
          >
            Start Chat
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="p-3 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl w-fit mx-auto mb-4">
            <FileText className="w-6 h-6 text-teal-600" />
          </div>
          <h3 className="font-semibold text-zinc-900 mb-2 text-center">User Guide</h3>
          <p className="text-sm text-zinc-600 mb-4 text-center">Browse documentation and tutorials</p>
          <button
            onClick={() => window.open('/docs', '_blank')}
            className="w-full px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-lg hover:from-teal-600 hover:to-emerald-700 transition-all shadow-lg"
          >
            View Docs
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="p-3 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl w-fit mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-zinc-900 mb-2 text-center">Report Issue</h3>
          <p className="text-sm text-zinc-600 mb-4 text-center">Submit technical problems or bugs</p>
          <button
            onClick={() => setShowIssueForm(true)}
            className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-all shadow-lg"
          >
            Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-6 h-6 text-zinc-600" />
            <h2 className="text-lg font-semibold text-zinc-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-zinc-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full cursor-pointer font-medium text-zinc-900 hover:bg-zinc-50 transition-colors p-4 flex items-start justify-between gap-2"
                >
                  <span className="text-left">{faq.question}</span>
                  {faq.expanded ? (
                    <ChevronDown className="w-5 h-5 flex-shrink-0 text-zinc-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 flex-shrink-0 text-zinc-400" />
                  )}
                </button>
                {faq.expanded && (
                  <div className="px-4 pb-4 text-sm text-zinc-600 bg-zinc-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="flex items-center gap-3 mb-6">
            <MessageCircle className="w-6 h-6 text-zinc-600" />
            <h2 className="text-lg font-semibold text-zinc-900">Send us a Message</h2>
          </div>

          {messageSent ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="text-xl font-semibold text-zinc-900 mb-2">Message Sent!</h4>
              <p className="text-zinc-600">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  placeholder="Brief description of your inquiry"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-700 mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 resize-none"
                  placeholder="Describe your question or issue in detail..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg font-medium"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      {showChat && (
        <div className="fixed bottom-6 right-6 w-96 bg-white rounded-xl shadow-2xl border border-zinc-200 flex flex-col h-[600px] z-50">
          <div className="p-4 border-b border-zinc-200 flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-xl">
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5" />
              <h3 className="font-semibold">Live Chat Support</h3>
            </div>
            <button onClick={() => setShowChat(false)} className="p-1 hover:bg-white/20 rounded transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-auto p-4 space-y-4">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg p-3 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'bg-gradient-to-r from-purple-50 to-indigo-50 text-slate-900'
                }`}>
                  <p className="text-sm">{msg.message}</p>
                  <p className="text-xs mt-1 opacity-70">{msg.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-zinc-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendChatMessage()}
                className="flex-1 px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Type your message..."
              />
              <button
                onClick={handleSendChatMessage}
                className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {showIssueForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full mx-4 shadow-2xl">
            <div className="p-6 border-b border-zinc-200 flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-zinc-900">Report an Issue</h3>
              <button onClick={() => setShowIssueForm(false)} className="p-2 hover:bg-zinc-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {issueSent ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="text-xl font-semibold text-zinc-900 mb-2">Issue Reported!</h4>
                <p className="text-zinc-600">Our team will investigate this issue.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitIssue} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm text-zinc-700 mb-2">Issue Type</label>
                  <select
                    className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                    required
                  >
                    <option value="">Select issue type</option>
                    <option value="bug">Bug Report</option>
                    <option value="performance">Performance Issue</option>
                    <option value="feature">Feature Request</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-zinc-700 mb-2">Description</label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 resize-none"
                    placeholder="Describe the issue in detail..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-700 mb-2">Priority</label>
                  <select
                    className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                    required
                  >
                    <option value="">Select priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-all shadow-lg"
                >
                  Submit Issue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}