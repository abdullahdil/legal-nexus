import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
    Briefcase,
    Gavel,
    Clock,
    TrendingUp,
    Plus,
    Search,
    FileText,
    Calendar,
    Zap,
    User,
    CheckSquare,
    Upload
} from 'lucide-react';
import useAuthStore from '../store/authStore';
import DocumentUploadModal from '../components/DocumentUploadModal';

export default function Dashboard() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const isLitigant = user?.role === 'litigant';
    const isClerk = user?.role === 'clerk';
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [metrics, setMetrics] = useState([]);
    const [recentActivity, setRecentActivity] = useState([]);
    const [clerkTasks, setClerkTasks] = useState([]);
    const [upcomingHearings] = useState([
        { id: 1, case: 'State vs. Ali', court: 'Lahore High Court', date: 'Tomorrow, 9:00 AM', status: 'Urgent' },
        { id: 2, case: 'Fatima vs. State', court: 'Civil Court', date: 'Dec 20, 11:30 AM', status: 'Routine' },
    ]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await api.get('/dashboard');
                const { stats, recentActivity: activity, pendingTasks } = response.data;

                // Map icon strings to actual icon components
                const iconMap = { Briefcase, Gavel, Clock, TrendingUp, Calendar, User, CheckSquare, Upload };
                const mappedStats = stats.map(stat => ({
                    ...stat,
                    icon: iconMap[stat.icon] || Briefcase
                }));

                setMetrics(mappedStats);
                setRecentActivity(activity || []);
                setClerkTasks(pendingTasks || []);
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            }
        };

        if (user) {
            fetchDashboardData();
        }
    }, [user]);

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome back, {user?.name || 'User'}. {isClerk ? 'Here are your tasks for today.' : "Here's what's happening today."}
                    </p>
                </div>
                <div className="flex gap-2">
                    {isLitigant ? (
                        <Button onClick={() => navigate('/find-lawyer')} className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                            <Zap className="mr-2 h-4 w-4" /> Find a Lawyer
                        </Button>
                    ) : isClerk ? (
                        <Button onClick={() => setIsUploadModalOpen(true)}>
                            <Upload className="mr-2 h-4 w-4" /> Upload Document
                        </Button>
                    ) : (
                        <Button onClick={() => navigate('/cases/new')}>
                            <Plus className="mr-2 h-4 w-4" /> New Case
                        </Button>
                    )}
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {metrics.map((metric, i) => (
                    <Card key={i}>
                        <CardContent className="p-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                                <div className="flex items-baseline gap-2">
                                    <h3 className="text-2xl font-bold">{metric.value}</h3>
                                    {metric.subtext && (
                                        <span className="text-xs text-green-600 font-medium">{metric.subtext}</span>
                                    )}
                                </div>
                            </div>
                            <div className={`p-3 rounded-full ${metric.bg} ${metric.color}`}>
                                <metric.icon className="h-5 w-5" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-7">
                {/* Main Content Area */}
                <div className="md:col-span-4 space-y-6">
                    {isClerk ? (
                        <Card>
                            <CardHeader>
                                <CardTitle>Pending Tasks</CardTitle>
                                <CardDescription>Tasks assigned by Adv. Ali Khan</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {clerkTasks.map((task) => (
                                        <div key={task.id} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                                            <div className="flex items-start gap-3">
                                                <div className={`mt-1 h-2 w-2 rounded-full ${task.status === 'Completed' ? 'bg-green-500' : 'bg-red-500'}`} />
                                                <div>
                                                    <p className="font-medium text-sm">{task.title}</p>
                                                    <p className="text-xs text-muted-foreground">{task.case}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-muted-foreground">{task.due}</p>
                                                <Badge variant={task.status === 'Completed' ? 'outline' : 'secondary'} className="mt-1 text-[10px]">
                                                    {task.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Activity</CardTitle>
                                <CardDescription>Your latest actions and notifications</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-8">
                                    {recentActivity.map((activity) => (
                                        <div key={activity.id} className="flex items-start gap-4">
                                            <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium leading-none">{activity.title}</p>
                                                <p className="text-sm text-muted-foreground">{activity.desc}</p>
                                                <p className="text-xs text-muted-foreground pt-1">{activity.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Sidebar Area */}
                <div className="md:col-span-3 space-y-6">
                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4">
                            {isLitigant ? (
                                <>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/find-lawyer')}>
                                        <Search className="h-5 w-5" />
                                        Find Lawyer
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/quick-hire')}>
                                        <Zap className="h-5 w-5" />
                                        Quick Hire
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                                        <Briefcase className="h-5 w-5" />
                                        My Cases
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                                        <FileText className="h-5 w-5" />
                                        Documents
                                    </Button>
                                </>
                            ) : isClerk ? (
                                <>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/cases/cause-list')}>
                                        <Calendar className="h-5 w-5" />
                                        Cause List
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => setIsUploadModalOpen(true)}>
                                        <Upload className="h-5 w-5" />
                                        Upload Docs
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/research')}>
                                        <Search className="h-5 w-5" />
                                        Research
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/chat')}>
                                        <User className="h-5 w-5" />
                                        Bar Chat
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                                        <Search className="h-5 w-5" />
                                        Search Law
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                                        <FileText className="h-5 w-5" />
                                        Draft Contract
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                                        <Calendar className="h-5 w-5" />
                                        Schedule
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/cases')}>
                                        <Briefcase className="h-5 w-5" />
                                        My Cases
                                    </Button>
                                </>
                            )}
                        </CardContent>
                    </Card>

                    {/* Upcoming Hearings */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Upcoming Hearings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {upcomingHearings.map((hearing) => (
                                <div key={hearing.id} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                                    <div className="space-y-1">
                                        <p className="font-medium text-sm">{hearing.case}</p>
                                        <p className="text-xs text-muted-foreground">{hearing.court}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium">{hearing.date}</p>
                                        <Badge variant={hearing.status === 'Urgent' ? 'destructive' : 'secondary'} className="text-[10px]">
                                            {hearing.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <DocumentUploadModal
                isOpen={isUploadModalOpen}
                onClose={() => setIsUploadModalOpen(false)}
            />
        </div>
    );
}
