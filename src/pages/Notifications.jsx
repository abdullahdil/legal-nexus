import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Bell, Calendar, FileText, Info, Check, Trash2 } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Notifications() {
    const { user } = useAuthStore();
    const isLitigant = user?.role === 'litigant';

    // Mock Notifications Data
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: 'Hearing Reminder',
            message: 'Upcoming hearing for Case #2024-001 tomorrow at 9:00 AM.',
            type: 'hearing',
            date: '2 hours ago',
            read: false
        },
        {
            id: 2,
            title: 'New Document Uploaded',
            message: isLitigant
                ? 'Adv. Ali Khan uploaded the Order Sheet for Case #2023-089.'
                : 'Client John Doe uploaded a new evidence file.',
            type: 'document',
            date: '5 hours ago',
            read: false
        },
        {
            id: 3,
            title: 'System Update',
            message: 'Platform maintenance scheduled for Saturday night.',
            type: 'system',
            date: '1 day ago',
            read: true
        },
        {
            id: 4,
            title: isLitigant ? 'Case Status Update' : 'New Case Assigned',
            message: isLitigant
                ? 'Your case #2024-001 status has been updated to "Active".'
                : 'You have been assigned to a new case #2024-055.',
            type: 'info',
            date: '2 days ago',
            read: true
        }
    ]);

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const deleteNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'hearing': return <Calendar className="h-5 w-5 text-orange-500" />;
            case 'document': return <FileText className="h-5 w-5 text-blue-500" />;
            case 'system': return <Info className="h-5 w-5 text-gray-500" />;
            default: return <Bell className="h-5 w-5 text-primary" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
                    <p className="text-muted-foreground">
                        Stay updated with your latest case activities and alerts.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={markAllRead}>
                        <Check className="mr-2 h-4 w-4" /> Mark all as read
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                {notifications.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                            <Bell className="h-12 w-12 mb-4 opacity-20" />
                            <p>No notifications to show.</p>
                        </CardContent>
                    </Card>
                ) : (
                    notifications.map((notification) => (
                        <Card key={notification.id} className={`transition-colors ${notification.read ? 'bg-background' : 'bg-muted/30 border-l-4 border-l-primary'}`}>
                            <CardContent className="p-4 flex items-start gap-4">
                                <div className={`p-2 rounded-full bg-background border shadow-sm mt-1`}>
                                    {getIcon(notification.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className={`text-sm font-semibold ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                                            {notification.title}
                                        </h4>
                                        <span className="text-xs text-muted-foreground">{notification.date}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {notification.message}
                                    </p>
                                    {!notification.read && (
                                        <Button variant="link" className="p-0 h-auto text-xs" onClick={() => markAsRead(notification.id)}>
                                            Mark as read
                                        </Button>
                                    )}
                                </div>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => deleteNotification(notification.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
