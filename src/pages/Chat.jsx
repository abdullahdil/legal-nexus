import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Send, Users, Hash, MoreVertical, Search, Paperclip, Smile } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Chat() {
    const { user } = useAuthStore();
    const isClerk = user?.role === 'clerk';
    const [activeRoom, setActiveRoom] = useState(isClerk ? 'clerks' : 'general');
    const [messageInput, setMessageInput] = useState('');
    const messagesEndRef = useRef(null);

    const allRooms = [
        { id: 'general', name: 'General Bar Room', type: 'public', unread: 0, roles: ['lawyer', 'clerk'] },
        { id: 'criminal', name: 'Criminal Law Updates', type: 'public', unread: 3, roles: ['lawyer'] },
        { id: 'civil', name: 'Civil Litigation', type: 'public', unread: 0, roles: ['lawyer'] },
        { id: 'clerks', name: 'Clerks Association', type: 'private', unread: 5, roles: ['clerk'] },
        { id: 'lhc', name: 'LHC Bar Notices', type: 'announcement', unread: 12, roles: ['lawyer', 'clerk'] },
    ];

    const rooms = allRooms.filter(room => room.roles.includes(user?.role || 'lawyer'));

    const [messages, setMessages] = useState([]);
    const socketRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Handle Direct Message Navigation
    const location = useLocation();

    useEffect(() => {
        if (location.state?.roomId) {
            const { roomId, partnerName } = location.state;

            // valid DM check
            if (roomId.startsWith('dm-')) {
                // If room doesn't exist in our static list, we'll need to treat it as a DM
                // For now, let's append it purely for UI state if it's not there
                setActiveRoom(roomId);
            }
        }
    }, [location.state]);

    // Dynamic Rooms List (merging static + active DM if exists)
    const [dynamicRooms, setDynamicRooms] = useState(rooms);

    useEffect(() => {
        if (location.state?.roomId && location.state?.partnerName) {
            const { roomId, partnerName } = location.state;
            const exists = rooms.find(r => r.id === roomId);
            if (!exists) {
                setDynamicRooms([
                    ...rooms,
                    {
                        id: roomId,
                        name: partnerName,
                        type: 'private',
                        unread: 0,
                        roles: ['lawyer', 'clerk', 'client']
                    }
                ]);
            } else {
                setDynamicRooms(rooms);
            }
        } else {
            setDynamicRooms(rooms);
        }
    }, [location.state, rooms]);

    // Initialize Socket.IO
    useEffect(() => {
        socketRef.current = io('http://localhost:5000');

        socketRef.current.on('connect', () => {
            console.log('Connected to socket server');
        });

        socketRef.current.on('receive_message', (data) => {
            if (data.roomId === activeRoom) {
                setMessages((prev) => {
                    // Avoid duplicates
                    if (prev.some(m => m.id === data._id)) return prev;

                    return [...prev, {
                        id: data._id || Date.now(),
                        sender: data.sender?.name || 'Unknown',
                        text: data.content,
                        time: new Date(data.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        isMe: data.sender?.email === user.email,
                        avatar: data.sender?.name?.[0] || '?',
                    }];
                });
            }
        });

        return () => {
            socketRef.current.disconnect();
        };
    }, [activeRoom]);

    // Join room and fetch messages
    useEffect(() => {
        if (socketRef.current) {
            socketRef.current.emit('join_room', activeRoom);
        }

        const fetchMessages = async () => {
            try {
                const response = await api.get(`/messages/${activeRoom}`);
                const formattedMessages = response.data.map(msg => ({
                    id: msg._id, // Use _id from MongoDB
                    sender: msg.sender?.name || 'Unknown',
                    text: msg.content,
                    time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isMe: msg.sender?.email === user.email,
                    avatar: msg.sender?.name?.[0] || '?',
                }));
                setMessages(formattedMessages);
            } catch (error) {
                console.error('Failed to fetch messages:', error);
            }
        };

        fetchMessages();
    }, [activeRoom, user.email]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // ✅ stop whole page scroll (locks body)
    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prev;
        };
    }, []);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!messageInput.trim()) return;

        try {
            const payload = {
                content: messageInput,
                roomId: activeRoom,
            };

            const response = await api.post('/messages', payload);
            const savedMessage = response.data;

            if (savedMessage) {
                const newMessage = {
                    id: savedMessage._id,
                    sender: 'You',
                    text: savedMessage.content,
                    time: new Date(savedMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isMe: true,
                    avatar: user.name?.[0] || 'Y',
                };

                setMessages((prev) => [...prev, newMessage]);
                socketRef.current.emit('send_message', { ...savedMessage, roomId: activeRoom });
                setMessageInput('');
            }
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    };

    return (
        // ✅ fixed-height container + zoom out a bit
        <div className="h-screen overflow-hidden p-4">
            <div className="h-full flex gap-6 origin-top scale-[0.95]">
                {/* Rooms Sidebar */}
                <Card className="w-80 flex flex-col min-h-0">
                    <CardHeader className="p-4 border-b shrink-0">
                        <CardTitle className="text-lg font-semibold flex items-center justify-between">
                            Messages
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </CardTitle>
                        <div className="relative mt-2">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search rooms..." className="pl-9" />
                        </div>
                    </CardHeader>

                    {/* ✅ scrollable rooms list */}
                    <CardContent className="flex-1 min-h-0 overflow-y-auto p-2 space-y-1">
                        {dynamicRooms.map((room) => (
                            <button
                                key={room.id}
                                onClick={() => setActiveRoom(room.id)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-colors ${activeRoom === room.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted text-muted-foreground'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`h-8 w-8 rounded-full flex items-center justify-center ${activeRoom === room.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                                            }`}
                                    >
                                        <Hash className="h-4 w-4" />
                                    </div>
                                    <div className="text-left">
                                        <p className={activeRoom === room.id ? 'text-foreground' : ''}>{room.name}</p>
                                        <p className="text-xs font-normal opacity-70">
                                            {room.type === 'public' ? 'Public Group' : 'Private Group'}
                                        </p>
                                    </div>
                                </div>

                                {room.unread > 0 && (
                                    <Badge
                                        variant="destructive"
                                        className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px]"
                                    >
                                        {room.unread}
                                    </Badge>
                                )}
                            </button>
                        ))}
                    </CardContent>
                </Card>

                {/* Chat Area */}
                <Card className="flex-1 flex flex-col min-h-0">
                    {/* Chat Header */}
                    <div className="p-4 border-b flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Hash className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold">{dynamicRooms.find((r) => r.id === activeRoom)?.name || 'Chat'}</h3>
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Users className="h-3 w-3" /> 128 members • 12 online
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* ✅ scrollable messages list */}
                    <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 bg-muted/20">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex gap-3 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                                <div
                                    className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${msg.isMe
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted-foreground/20 text-muted-foreground'
                                        }`}
                                >
                                    {msg.avatar}
                                </div>

                                <div className={`max-w-[70%] space-y-1 ${msg.isMe ? 'items-end flex flex-col' : ''}`}>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-medium text-muted-foreground">{msg.sender}</span>
                                        <span className="text-[10px] text-muted-foreground/70">{msg.time}</span>
                                    </div>

                                    <div
                                        className={`p-3 rounded-2xl text-sm ${msg.isMe
                                            ? 'bg-primary text-primary-foreground rounded-tr-none'
                                            : 'bg-background border rounded-tl-none shadow-sm'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t bg-background shrink-0">
                        <form onSubmit={handleSendMessage} className="flex gap-2">
                            <Button type="button" variant="ghost" size="icon" className="shrink-0">
                                <Paperclip className="h-5 w-5 text-muted-foreground" />
                            </Button>
                            <Input
                                placeholder="Type a message..."
                                className="flex-1"
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                            />
                            <Button type="button" variant="ghost" size="icon" className="shrink-0">
                                <Smile className="h-5 w-5 text-muted-foreground" />
                            </Button>
                            <Button type="submit" size="icon" disabled={!messageInput.trim()}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </div>
                </Card>
            </div>
        </div>
    );
}
