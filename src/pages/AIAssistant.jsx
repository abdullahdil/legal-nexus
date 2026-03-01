import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Bot, Send, User, Sparkles, FileText, Scale } from 'lucide-react';

export default function AIAssistant() {
    const [messages, setMessages] = useState([
        { role: 'model', text: 'Hello! I am your legal AI assistant. I can help you draft contracts, summarize legal documents, or research case laws. How can I assist you today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    // Auto-scroll whenever messages change
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            // Prepare conversation history for Gemini API
            // We skip the first message (static greeting) to ensure the conversation starts with a 'user' role
            const historyMessages = messages.slice(1);

            const contents = historyMessages.map(m => ({
                role: m.role === 'user' ? 'user' : 'model',
                parts: [{ text: m.text }]
            }));

            // Add the current user message to the payload
            contents.push({
                role: 'user',
                parts: [{ text: userMessage.text }]
            });

            // Direct call to Gemini API using the provided key
            const API_KEY = "AIzaSyD08FuDWe44xRFFKMvupRENaImnDXfp17Q";

            // System instruction for guardrails
            const systemInstruction = {
                role: "system",
                parts: [{ text: "You are a specialized Legal AI Assistant for a lawyer portal. You must ONLY answer questions related to Law, Justice, Courts, Legal Procedures, Case Laws, and Drafting Legal Documents. If a user asks about anything else (e.g., general knowledge, coding unrelated to law, cooking, personal advice), you must strictly refuse and say: 'I am a specialized Legal AI Assistant. I can only assist with legal matters.'" }]
            };

            // Use gemini-2.5-flash as requested
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY.trim()}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    system_instruction: systemInstruction,
                    contents
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error?.message || response.statusText);
            }

            const botText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";
            setMessages(prev => [...prev, { role: 'model', text: botText }]);

        } catch (error) {
            console.error("AI Chat Error:", error);
            setMessages(prev => [...prev, { role: 'model', text: `Error: ${error.message}` }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const setPrompt = (prompt) => {
        setInput(prompt);
    };

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col space-y-4">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                    <Sparkles className="h-8 w-8 text-primary" />
                    AI Legal Assistant
                </h1>
                <p className="text-muted-foreground">
                    Powered by Gemini. Draft, research, and summarize with AI.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full">
                {/* Sidebar / Quick Actions */}
                <Card className="md:col-span-1 h-fit">
                    <CardHeader>
                        <CardTitle className="text-lg">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-2">
                        <Button variant="outline" className="justify-start" onClick={() => setPrompt("Draft a Non-Disclosure Agreement (NDA) for a software developer.")}>
                            <FileText className="mr-2 h-4 w-4" />
                            Draft NDA
                        </Button>
                        <Button variant="outline" className="justify-start" onClick={() => setPrompt("Summarize the key points of the Contract Act, 1872 regarding breach of contract.")}>
                            <Scale className="mr-2 h-4 w-4" />
                            Research Contract Act
                        </Button>
                        <Button variant="outline" className="justify-start" onClick={() => setPrompt("Draft a legal notice for defamation.")}>
                            <FileText className="mr-2 h-4 w-4" />
                            Draft Legal Notice
                        </Button>
                    </CardContent>
                </Card>

                {/* Chat Area */}
                <Card className="md:col-span-3 flex flex-col h-full overflow-hidden">
                    <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((m, index) => (
                            <div key={index} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                                        {m.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                                    </div>
                                    <div className={`rounded-lg p-3 text-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                                        <p className="whitespace-pre-wrap">{m.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {loading && messages[messages.length - 1].role !== 'model' && (
                            /* Show loading dots only if we haven't started streaming yet */
                            <div className="flex justify-start">
                                <div className="flex gap-3 max-w-[80%]">
                                    <div className="h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shrink-0">
                                        <Bot className="h-5 w-5" />
                                    </div>
                                    <div className="bg-secondary rounded-lg p-3 text-sm">
                                        <div className="flex gap-1">
                                            <span className="animate-bounce">.</span>
                                            <span className="animate-bounce delay-100">.</span>
                                            <span className="animate-bounce delay-200">.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={scrollRef} />
                    </CardContent>
                    <CardFooter className="p-4 border-t">
                        <div className="flex w-full gap-2">
                            <Input
                                placeholder="Type your legal query..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={loading}
                            />
                            <Button onClick={handleSend} disabled={loading || !input.trim()}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
