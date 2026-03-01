import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Search, Filter, FileText, Calendar, Clock, ChevronRight, Download } from 'lucide-react';

export default function ClientCases() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [cases, setCases] = useState([]);

    useEffect(() => {
        const fetchCases = async () => {
            try {
                const response = await api.get('/cases');
                const transformedCases = response.data.map(c => ({
                    id: c._id || c.id,
                    title: c.title,
                    lawyer: 'Adv. Ali Khan', // Mock for now
                    court: c.court || 'N/A',
                    status: c.status || 'Pending',
                    nextHearing: c.nextHearingDate ? new Date(c.nextHearingDate).toLocaleDateString() : 'Not scheduled',
                    lastUpdate: `Updated ${new Date(c.updatedAt).toLocaleDateString()}`,
                    progress: c.status === 'Active' ? 45 : c.status === 'Won' ? 100 : 20
                }));
                setCases(transformedCases);
            } catch (error) {
                console.error('Failed to fetch cases:', error);
            }
        };

        fetchCases();
    }, []);

    const filteredCases = cases.filter(c =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Cases</h1>
                    <p className="text-muted-foreground">
                        Track the progress of your ongoing legal matters.
                    </p>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by case title or ID..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
            </div>

            {/* Cases List */}
            <div className="grid gap-6">
                {filteredCases.map((c) => (
                    <Card key={c.id} className="overflow-hidden">
                        <CardHeader className="bg-muted/40 pb-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Badge variant="outline">#{c.id}</Badge>
                                        <Badge className={c.status === 'Active' ? 'bg-green-500' : 'bg-amber-500'}>{c.status}</Badge>
                                    </div>
                                    <CardTitle className="text-xl">{c.title}</CardTitle>
                                    <CardDescription className="flex items-center gap-2 mt-1">
                                        <span className="font-medium text-foreground">{c.lawyer}</span> • {c.court}
                                    </CardDescription>
                                </div>
                                <Button variant="ghost" size="icon">
                                    <ChevronRight className="h-5 w-5" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <Calendar className="h-4 w-4" /> Next Hearing
                                    </p>
                                    <p className="font-semibold">{c.nextHearing}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <Clock className="h-4 w-4" /> Last Update
                                    </p>
                                    <p className="font-medium">{c.lastUpdate}</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Case Progress</span>
                                        <span className="font-medium">{c.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary transition-all duration-500"
                                            style={{ width: `${c.progress}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-muted/20 border-t flex justify-between items-center py-3">
                            <div className="flex gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1 hover:text-primary cursor-pointer">
                                    <FileText className="h-4 w-4" /> View Order Sheet
                                </span>
                                <span className="flex items-center gap-1 hover:text-primary cursor-pointer">
                                    <Download className="h-4 w-4" /> Download Case File
                                </span>
                            </div>
                            <Button variant="link" className="p-0 h-auto font-semibold">
                                View Full Details
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
