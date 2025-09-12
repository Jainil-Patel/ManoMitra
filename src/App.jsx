import React, { useState, useEffect, useRef } from 'react';

// --- Helper Data ---
const featuresData = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>,
    title: "AI First-Aid Support",
    description: "Get immediate, 24/7 guidance with our friendly AI chatbot. Learn coping strategies for stress, anxiety, and low moods.",
    color: "blue"
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="m9 14 2 2 4-4"/></svg>,
    title: "Confidential Bookings",
    description: "Easily schedule a private session with an on-campus counselor. Your privacy is our top priority.",
    color: "green"
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>,
    title: "Resource Hub",
    description: "Access curated videos, articles, and relaxation audio in English and regional languages to build mental resilience.",
    color: "purple"
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    title: "Peer Support Forum",
    description: "Connect with fellow students in a moderated, anonymous forum. Share experiences and support each other.",
    color: "yellow"
  }
];

const resourcesData = [
    {
        image: "https://placehold.co/600x400/a5b4fc/ffffff?text=Mindfulness",
        category: "GUIDED AUDIO",
        title: "5-Minute Mindfulness Meditation",
        description: "A short audio guide to help you ground yourself during stressful moments. Perfect for a quick break.",
        color: "blue"
    },
    {
        image: "https://placehold.co/600x400/fca5a5/ffffff?text=Stress+Mgt.",
        category: "VIDEO",
        title: "Managing Exam Stress",
        description: "Learn practical techniques to handle academic pressure and improve focus before and during exams.",
        color: "red"
    },
    {
        image: "https://placehold.co/600x400/86efac/ffffff?text=Sleep+Hygiene",
        category: "ARTICLE",
        title: "Guide to Better Sleep",
        description: "Tips and tricks for improving your sleep hygiene, essential for mental and physical health.",
        color: "green"
    }
];


// --- Sub-Components ---

const Header = () => (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><path d="M12 2a5 5 0 0 0-5 5v2H5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-2V7a5 5 0 0 0-5-5z"/><path d="M8 14v1a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4v-1"/><path d="M8 12h8"/></svg>
                <h1 className="text-2xl font-bold text-slate-800">Mano Mitra <span className="text-blue-600 text-lg">by Team Shield</span></h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
                <a href="#features" className="text-slate-600 hover:text-blue-600 transition-colors">Features</a>
                <a href="#resources" className="text-slate-600 hover:text-blue-600 transition-colors">Resources</a>
                <a href="#support" className="text-slate-600 hover:text-blue-600 transition-colors">Peer Support</a>
                <a href="#admin" className="text-slate-600 hover:text-blue-600 transition-colors">Admin Dashboard</a>
            </div>
            <a href="#booking" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-transform hover:scale-105">Book a Session</a>
        </nav>
    </header>
);

const Hero = () => (
    <section className="hero-gradient py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">A Smart India Hackathon Prototype by Team Shield</p>
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mt-4">Your Safe Space for Mental Well-being.</h2>
            <p className="text-lg md:text-xl text-slate-600 mt-6 max-w-3xl mx-auto">A confidential, stigma-free platform to support your mental health journey through college.</p>
            <div className="mt-10 flex justify-center items-center space-x-4">
                <a href="#chatbot" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-slate-100 transition-all transform hover:scale-105">Chat with AI Assistant</a>
                <a href="#resources" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition-all transform hover:scale-105">Explore Resources</a>
            </div>
        </div>
    </section>
);

const FeatureCard = ({ icon, title, description, color }) => {
    const colorClasses = {
        blue: "bg-blue-100 text-blue-600",
        green: "bg-green-100 text-green-600",
        purple: "bg-purple-100 text-purple-600",
        yellow: "bg-yellow-100 text-yellow-600",
    }
    return (
        <div className="feature-card bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div className={`${colorClasses[color]} w-12 h-12 rounded-lg flex items-center justify-center`}>
                {icon}
            </div>
            <h4 className="font-bold text-lg mt-4">{title}</h4>
            <p className="text-slate-600 text-sm mt-2">{description}</p>
        </div>
    );
};

const Features = () => (
    <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-slate-900">A Complete Support System</h3>
                <p className="text-slate-600 mt-2">Designed to provide timely, accessible, and comprehensive mental health support.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuresData.map(feature => <FeatureCard key={feature.title} {...feature} />)}
            </div>
        </div>
    </section>
);

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [currentStage, setCurrentStage] = useState('start');
    const chatBodyRef = useRef(null);
    
    const chatbotFlow = {
        start: { message: "Hello! I'm the Mano Mitra AI assistant. I'm here to offer some initial support. How are you feeling today?", options: ["I'm feeling stressed", "I'm feeling anxious", "I'm feeling a bit down", "Just browsing"], responses: { "I'm feeling stressed": "stress", "I'm feeling anxious": "anxiety", "I'm feeling a bit down": "down", "Just browsing": "browsing" }},
        stress: { message: "It's completely normal to feel stressed, especially with academic pressures. Here are a few things that might help. Which one would you like to explore?", options: ["Breathing Exercise", "Time Management Tip", "Talk to someone"], responses: { "Breathing Exercise": "breathe", "Time Management Tip": "time", "Talk to someone": "talk" }},
        anxiety: { message: "Anxiety can be overwhelming. Let's try to ground ourselves. Here are some options:", options: ["5-4-3-2-1 Method", "Positive Affirmations", "Book a session"], responses: { "5-4-3-2-1 Method": "grounding", "Positive Affirmations": "affirm", "Book a session": "book" }},
        down: { message: "I'm sorry to hear you're feeling down. Sometimes a small action can make a difference. What sounds most manageable right now?", options: ["Listen to uplifting audio", "Go for a short walk", "Connect with a peer"], responses: { "Listen to uplifting audio": "resource", "Go for a short walk": "walk", "Connect with a peer": "peer" }},
        breathe: { message: "Okay, let's try a simple breathing exercise. It's called Box Breathing. <br>1. Inhale for 4 seconds. <br>2. Hold for 4 seconds. <br>3. Exhale for 4 seconds. <br>4. Hold for 4 seconds. <br>Repeat this a few times. This can help calm your nervous system. Would you like another tip?", options: ["Yes, another tip", "No, I'm good for now"], responses: { "Yes, another tip": "stress", "No, I'm good for now": "end"}},
        grounding: { message: "The 5-4-3-2-1 method is great for grounding. Look around you and identify: <br>• <strong>5</strong> things you can see <br>• <strong>4</strong> things you can touch <br>• <strong>3</strong> things you can hear <br>• <strong>2</strong> things you can smell <br>• <strong>1</strong> thing you can taste. <br>This helps bring your focus to the present moment.", options: ["Tell me more", "Thanks!"], responses: { "Tell me more": "anxiety", "Thanks!": "end"}},
        talk: { message: "Talking about it can really help. You can book a confidential session with a campus counselor or connect with a student in our peer support forum. Both are safe and non-judgmental spaces.", options: ["Book a session", "Go to Peer Forum", "Main menu"], responses: { "Book a session": "book", "Go to Peer Forum": "peer", "Main menu": "start"}},
        book: { message: "Great choice. Taking that step is a sign of strength. I can take you to our confidential booking page.", action: () => document.getElementById('booking').scrollIntoView({behavior: 'smooth'}), options: ["Back to main menu"], responses: {"Back to main menu": "start"}},
        peer: { message: "Connecting with peers who understand can be very comforting. I'll take you to the forum.", action: () => document.getElementById('support').scrollIntoView({behavior: 'smooth'}), options: ["Back to main menu"], responses: {"Back to main menu": "start"}},
        resource: { message: "Our resource hub has guided audio, videos and articles. Let me take you there.", action: () => document.getElementById('resources').scrollIntoView({behavior: 'smooth'}), options: ["Back to main menu"], responses: {"Back to main menu": "start"}},
        end: { message: "You're welcome. Remember to be kind to yourself. I'm here if you need to talk again. Take care!", options: ["Start over"], responses: {"Start over": "start"}},
        browsing: { message: "Of course! Feel free to look around. This platform has an AI assistant, confidential booking, a resource hub, and a peer support forum. What are you most interested in?", options: ["Booking System", "Resource Hub", "Peer Support"], responses: {"Booking System": "book", "Resource Hub": "resource", "Peer Support": "peer"}}
    };
    
    useEffect(() => {
        setMessages([{ text: chatbotFlow.start.message, sender: 'bot', options: chatbotFlow.start.options }]);
    }, []);

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    const handleUserMessage = (text, optionClicked = false) => {
        const newUserMessage = { text, sender: 'user' };
        setMessages(prev => [...prev, newUserMessage]);
        
        const nextStageKey = optionClicked ? chatbotFlow[currentStage].responses[text] : null;

        if (nextStageKey) {
            setCurrentStage(nextStageKey);
            const stage = chatbotFlow[nextStageKey];
            setTimeout(() => {
                setMessages(prev => [...prev, { text: stage.message, sender: 'bot', options: stage.options }]);
                if (stage.action) stage.action();
            }, 500);
        } else {
             setTimeout(() => {
                let responseKey = 'start';
                if (text.toLowerCase().includes('stress')) { responseKey = 'stress'; }
                else if (text.toLowerCase().includes('anxiety')) { responseKey = 'anxiety'; }
                else if (text.toLowerCase().includes('sad') || text.toLowerCase().includes('down')) { responseKey = 'down'; }
                
                if(responseKey !== 'start') {
                    const stage = chatbotFlow[responseKey];
                    setCurrentStage(responseKey);
                    setMessages(prev => [...prev, { text: stage.message, sender: 'bot', options: stage.options }]);
                } else {
                    setMessages(prev => [...prev, { text: "I'm sorry, I'm not sure how to respond to that. You can try one of the options below or rephrase your concern.", sender: 'bot', options: chatbotFlow.start.options }]);
                }

            }, 500);
        }
    };
    
    const handleSend = () => {
        if (input.trim()) {
            handleUserMessage(input.trim());
            setInput("");
        }
    };
    
    const lastMessage = messages[messages.length - 1];

    return (
         <section id="chatbot" className="py-20">
            <div className="container mx-auto px-6">
                 <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-slate-900">AI-Guided First-Aid Support</h3>
                    <p className="text-slate-600 mt-2">A safe place to start. What's on your mind?</p>
                </div>
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 flex flex-col h-[600px]">
                    <div className="p-4 border-b border-slate-200 flex items-center space-x-3">
                        <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white">
                           <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
                           <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <div>
                            <p className="font-semibold">Mano Mitra AI Assistant</p>
                            <p className="text-xs text-slate-500">Online | Here to help</p>
                        </div>
                    </div>
                    <div id="chatbot-body" ref={chatBodyRef} className="flex-1 p-6 space-y-4 overflow-y-auto">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`${msg.sender === 'user' ? 'chatbot-bubble-user' : 'chatbot-bubble-bot'} p-3 rounded-lg max-w-xs md:max-w-md`} dangerouslySetInnerHTML={{ __html: msg.text }}></div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-200">
                        <div className="flex space-x-2">
                            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Type your message..." className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                            <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                            </button>
                        </div>
                         <div id="chatbot-options" className="mt-2 flex flex-wrap gap-2">
                            {lastMessage && lastMessage.options && lastMessage.options.map(option => (
                                <button key={option} onClick={() => handleUserMessage(option, true)} className="px-3 py-1 bg-white border border-slate-300 rounded-full text-sm text-slate-700 hover:bg-blue-100 hover:border-blue-500 transition-colors">{option}</button>
                            ))}
                         </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Booking = () => {
    const [submitted, setSubmitted] = useState(false);
    const [selectedDay, setSelectedDay] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="booking" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-slate-900">Book a Confidential Session</h3>
                    <p className="text-slate-600 mt-2">Take the next step. Schedule a free and private session with a professional counselor.</p>
                </div>
                <div className="max-w-2xl mx-auto bg-slate-50 p-8 rounded-2xl shadow-lg border border-slate-200">
                    {!submitted ? (
                        <form id="booking-form" onSubmit={handleSubmit}>
                            {/* Form fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="student-id" className="block text-sm font-medium text-slate-700">Anonymized Student ID (Optional)</label>
                                    <input type="text" id="student-id" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                <div>
                                    <label htmlFor="college" className="block text-sm font-medium text-slate-700">Select Your College</label>
                                    <select id="college" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                        <option>Govt. Degree College, Anantnag</option>
                                        <option>SP College, Srinagar</option>
                                        <option>Govt. College for Women, Jammu</option>
                                        <option>Govt. Degree College, Baramulla</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mt-6">
                                <label htmlFor="counseling-type" className="block text-sm font-medium text-slate-700">Preferred Mode of Counseling</label>
                                <select id="counseling-type" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                    <option>In-Person (On-Campus)</option>
                                    <option>Online Video Call</option>
                                    <option>Phone Call</option>
                                </select>
                            </div>
                            <div className="mt-6">
                                <label className="block text-sm font-medium text-slate-700">Select Preferred Day</label>
                                <div className="mt-2 grid grid-cols-3 md:grid-cols-5 gap-2">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                                        <button key={day} type="button" onClick={() => setSelectedDay(day)} className={`day-select p-2 border rounded-lg hover:bg-blue-100 hover:border-blue-500 transition ${selectedDay === day ? 'bg-blue-600 text-white' : ''}`}>{day}</button>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-6">
                                <label htmlFor="issue" className="block text-sm font-medium text-slate-700">Briefly state your concern (e.g., academic stress, anxiety)</label>
                                <textarea id="issue" rows="3" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                            </div>
                            <div className="mt-8 text-center">
                                <button type="submit" className="w-full md:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-transform hover:scale-105">Request Appointment</button>
                            </div>
                        </form>
                    ) : (
                        <div id="booking-confirmation" className="mt-6 p-4 text-center bg-green-100 text-green-800 rounded-lg">
                            <p className="font-semibold">Thank you! Your request has been sent.</p>
                            <p className="text-sm">A counselor will reach out to you via your college email to confirm the time slot. Everything you share is confidential.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

const ResourceCard = ({ image, category, title, description, color }) => {
    const colorClasses = {
        blue: "text-blue-600",
        red: "text-red-600",
        green: "text-green-600",
    }
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden feature-card">
            <img src={image} alt={title} className="w-full h-48 object-cover"/>
            <div className="p-6">
                <p className={`text-sm ${colorClasses[color]} font-semibold`}>{category}</p>
                <h4 className="font-bold text-lg mt-1">{title}</h4>
                <p className="text-slate-600 text-sm mt-2">{description}</p>
            </div>
        </div>
    );
};

const Resources = () => (
    <section id="resources" className="py-20">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-slate-900">Psychoeducational Resource Hub</h3>
                <p className="text-slate-600 mt-2">Build skills for mental wellness. Available in English, Kashmiri, Dogri, and Urdu.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {resourcesData.map(res => <ResourceCard key={res.title} {...res} />)}
            </div>
        </div>
    </section>
);

const PeerSupport = () => (
    <section id="support" className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-slate-900">Anonymous Peer Support Forum</h3>
                <p className="text-slate-600 mt-2">You are not alone. Connect with others who understand.</p>
            </div>
            <div className="max-w-4xl mx-auto bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="font-semibold">Feeling overwhelmed with finals. Any tips?</p>
                        <p className="text-sm text-slate-600 mt-1">I have three papers due next week and I can't seem to focus. It's causing a lot of anxiety. How do you all cope?</p>
                        <div className="text-xs text-slate-400 mt-2 flex items-center space-x-4">
                            <span>Posted by: Anonymous Panda</span>
                            <span>3 hours ago</span>
                            <span>5 Replies</span>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="font-semibold">How to deal with homesickness?</p>
                        <p className="text-sm text-slate-600 mt-1">This is my first year away from home and I'm finding it really hard, especially on weekends. Any advice would be appreciated.</p>
                        <div className="text-xs text-slate-400 mt-2 flex items-center space-x-4">
                            <span>Posted by: Anonymous Chinar</span>
                            <span>1 day ago</span>
                            <span>12 Replies</span>
                        </div>
                    </div>
                </div>
                <div className="mt-8">
                    <h4 className="font-bold text-lg mb-2">Share your thoughts anonymously</h4>
                    <textarea placeholder="Write your post here..." className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4"></textarea>
                    <button className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Post Anonymously</button>
                </div>
            </div>
        </div>
    </section>
);

const AdminDashboard = () => (
    <section id="admin" className="py-20">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-slate-900">Institutional Dashboard</h3>
                <p className="text-slate-600 mt-2">Data-driven insights for proactive mental health policy. (For authorized personnel only)</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-800 text-center mb-4">Screening Tool Results</h4>
                    <div className="space-y-3">
                        <div className="flex items-center gap-4"><span className="w-20 text-sm text-slate-600">Severe</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-red-500 h-5 rounded-full" style={{width: '15%'}}></div></div><span className="text-sm font-semibold">15%</span></div>
                        <div className="flex items-center gap-4"><span className="w-20 text-sm text-slate-600">Moderate</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-orange-400 h-5 rounded-full" style={{width: '35%'}}></div></div><span className="text-sm font-semibold">35%</span></div>
                        <div className="flex items-center gap-4"><span className="w-20 text-sm text-slate-600">Mild</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-yellow-400 h-5 rounded-full" style={{width: '25%'}}></div></div><span className="text-sm font-semibold">25%</span></div>
                        <div className="flex items-center gap-4"><span className="w-20 text-sm text-slate-600">Minimal</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-blue-400 h-5 rounded-full" style={{width: '25%'}}></div></div><span className="text-sm font-semibold">25%</span></div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-800 text-center mb-4">Top Concerns Reported</h4>
                    <div className="space-y-3">
                        <div className="flex items-center gap-4"><span className="w-28 text-sm text-slate-600">Academic Stress</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-sky-500 h-5 rounded-full" style={{width: '95%'}}></div></div></div>
                        <div className="flex items-center gap-4"><span className="w-28 text-sm text-slate-600">Anxiety</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-indigo-500 h-5 rounded-full" style={{width: '80%'}}></div></div></div>
                        <div className="flex items-center gap-4"><span className="w-28 text-sm text-slate-600">Sleep Issues</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-purple-500 h-5 rounded-full" style={{width: '55%'}}></div></div></div>
                        <div className="flex items-center gap-4"><span className="w-28 text-sm text-slate-600">Depression</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-pink-500 h-5 rounded-full" style={{width: '40%'}}></div></div></div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-800 text-center mb-4">Counseling Utilization</h4>
                    <div className="space-y-3">
                        <div className="flex items-center gap-4"><span className="w-16 text-sm text-slate-600">June</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-teal-500 h-5 rounded-full" style={{width: '95%'}}></div></div></div>
                        <div className="flex items-center gap-4"><span className="w-16 text-sm text-slate-600">May</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-teal-500 h-5 rounded-full" style={{width: '82%', opacity: '0.8'}}></div></div></div>
                        <div className="flex items-center gap-4"><span className="w-16 text-sm text-slate-600">April</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-teal-500 h-5 rounded-full" style={{width: '75%', opacity: '0.6'}}></div></div></div>
                        <div className="flex items-center gap-4"><span className="w-16 text-sm text-slate-600">March</span><div className="w-full bg-slate-200 rounded-full h-5"><div className="bg-teal-500 h-5 rounded-full" style={{width: '60%', opacity: '0.4'}}></div></div></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-slate-800 text-white py-12">
        <div className="container mx-auto px-6 text-center">
            <p className="font-bold text-lg">Mano Mitra</p>
            <p className="text-slate-400 mt-2">A prototype developed for Smart India Hackathon by Team Shield.</p>
            <div className="mt-4 text-sm text-slate-400">
                <p><strong>Disclaimer:</strong> This platform provides first-aid support and resources. It is not a substitute for professional medical advice, diagnosis, or treatment. In case of a mental health emergency, please contact the nearest hospital or a crisis helpline immediately.</p>
            </div>
        </div>
    </footer>
);


// --- Main App Component ---

export default function App() {
  return (
    <>

      <div className="bg-slate-50 text-slate-800">
        <Header />
        <main>
          <Hero />
          <Features />
          <Chatbot />
          <Booking />
          <Resources />
          <PeerSupport />
          <AdminDashboard />
        </main>
        <Footer />
      </div>
    </>
  );
}
