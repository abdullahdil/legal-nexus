import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Calendar, Clock, MapPin, Download, Bell } from 'lucide-react';

export default function CauseList() {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [hearings, setHearings] = useState([]);

    useEffect(() => {
        const fetchHearings = async () => {
            try {
                const response = await api.get('/cases');
                // Transform cases into hearing format
                const transformedHearings = response.data
                    .filter(c => c.nextHearingDate)
                    .map((c, index) => ({
                        id: c._id || index,
                        caseNo: c.caseNumber || c._id,
                        title: c.title,
                        court: c.court || 'Court Room 1',
                        judge: 'Justice Malik', // Mock
                        time: '09:30 AM', // Mock
                        status: 'Fixed',
                        isMine: true // Simplified
                    }));
                setHearings(transformedHearings);
            } catch (error) {
                console.error('Failed to fetch hearings:', error);
            }
        };

        fetchHearings();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Daily Cause List</h1>
                    <p className="text-muted-foreground">
                        View hearings scheduled for Lahore High Court.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Bell className="mr-2 h-4 w-4" /> SMS Alerts
                    </Button>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Download PDF
                    </Button>
                </div>
            </div>

            {/* Controls */}
            <Card>
                <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center">
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <input
                            type="date"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                        />
                    </div>
                    <select className="flex h-10 w-full md:w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <option>Lahore High Court</option>
                        <option>District Court Lahore</option>
                        <option>Islamabad High Court</option>
                    </select>
                </CardContent>
            </Card>

            {/* List */}
            <div className="space-y-4">
                {hearings.map((hearing) => (
                    <Card key={hearing.id} className={`transition-colors ${hearing.isMine ? 'border-primary/50 bg-primary/5' : ''}`}>
                        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-4 flex-1">
                                <div className="flex flex-col items-center justify-center min-w-[80px] p-2 bg-muted rounded-md text-center">
                                    <Clock className="h-4 w-4 mb-1 text-muted-foreground" />
                                    <span className="font-bold text-lg">{hearing.time}</span>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-lg">{hearing.caseNo}</h3>
                                        {hearing.isMine && <Badge>My Case</Badge>}
                                    </div>
                                    <p className="font-medium">{hearing.title}</p>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {hearing.court}</span>
                                        <span>•</span>
                                        <span>{hearing.judge}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Badge variant="outline" className="h-8 px-3">{hearing.status}</Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
