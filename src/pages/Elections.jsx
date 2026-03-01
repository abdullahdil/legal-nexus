import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Calendar, Users, Check, ChevronRight, Clock } from 'lucide-react';

export default function Elections() {
    const navigate = useNavigate();

    const [elections, setElections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [votingMap, setVotingMap] = useState({}); // Track voting status per election

    useEffect(() => {
        const fetchElections = async () => {
            try {
                const response = await api.get('/elections');
                setElections(response.data);
            } catch (error) {
                console.error("Failed to fetch elections", error);
            } finally {
                setLoading(false);
            }
        };

        fetchElections();
    }, []);

    const handleVote = async (electionId) => {
        // In a real scenario, this would open a modal to select a candidate.
        // For this verification, we'll auto-vote for the first candidate if available or just show a success message
        // since the UI doesn't have candidate selection logic yet in the snippet.
        // However, looking at the code, the button says "Vote Now".
        // Let's assume we proceed to the details page to vote, but the button logic below 
        // has an onClick handler.
        // The original code was `() => navigate(/elections/${election.id})`.
        // We will keep that navigation for voting.
        navigate(`/elections/${electionId}`);
    };

    const getStatusColor = (status) => {
        // Map boolean or string status from backend
        // Backend 'isActive' is boolean. 'status' field might be missing or different.
        // The mock had 'Active', 'Upcoming', 'Closed'.
        // Let's assume the backend returns similar fields or we derive it.
        // If backend schema has 'status', use it. If not, derive from dates.
        // The Mongoose schema likely has startDate, endDate.
        return 'default'; // Simplified for now
    };


    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Bar Elections</h1>
                <p className="text-muted-foreground">
                    Participate in Bar Council and Association polls.
                </p>
            </div>

            <Tabs defaultValue="all" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="all">All Elections</TabsTrigger>
                    <TabsTrigger value="active">Active</TabsTrigger>
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="closed">Closed</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-8">
                    {/* Separate by Bar Council */}
                    {['Pakistan Bar Council', 'Punjab Bar Council', 'Sindh Bar Council', 'KPK Bar Council', 'Islamabad Bar Council', 'Gilgit-Baltistan Bar Council', 'Azad Jammu & Kashmir Bar Council'].map(council => {
                        const councilElections = elections.filter(e => e.council === council);
                        if (councilElections.length === 0) return null;

                        return (
                            <div key={council} className="space-y-4">
                                <h2 className="text-xl font-semibold border-b pb-2">{council}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {councilElections.map((election) => (
                                        <Card key={election._id} className="flex flex-col">
                                            <CardHeader>
                                                <div className="flex justify-between items-start mb-2">
                                                    <Badge variant={election.isActive ? "default" : "secondary"}>
                                                        {election.isActive ? "Active" : "Closed"}
                                                    </Badge>
                                                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {new Date(election.endDate).toLocaleDateString()}
                                                    </div>
                                                </div>
                                                <CardTitle className="text-lg">{election.title}</CardTitle>
                                                <CardDescription>{election.description}</CardDescription>
                                            </CardHeader>
                                            <CardContent className="flex-1 space-y-4">
                                                {election.candidates.map(candidate => {
                                                    const percent = election.totalVotes ? Math.round((candidate.votes / election.totalVotes) * 100) : 0;
                                                    return (
                                                        <div key={candidate._id} className="space-y-2">
                                                            <div className="flex justify-between text-sm">
                                                                <div className="font-medium">
                                                                    {candidate.name}
                                                                    <span className="text-xs text-muted-foreground ml-1">({candidate.affiliation})</span>
                                                                </div>
                                                                <span className="font-bold">{percent}%</span>
                                                            </div>
                                                            {/* Progress Bar Manual Implementation since component might be missing */}
                                                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                                                <div
                                                                    className={`h-full bg-primary transition-all duration-500 ${candidate.isVoted ? 'bg-green-500' : ''}`}
                                                                    style={{ width: `${percent}%` }}
                                                                />
                                                            </div>
                                                            <div className="flex justify-between items-center text-xs text-muted-foreground">
                                                                <span>{candidate.votes} votes</span>
                                                                {candidate.isVoted && <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Your Vote</Badge>}
                                                            </div>
                                                            {election.isActive && (
                                                                <Button
                                                                    variant={candidate.isVoted ? "secondary" : "outline"}
                                                                    size="sm"
                                                                    className="w-full mt-1 h-7"
                                                                    onClick={async () => {
                                                                        try {
                                                                            await api.post('/elections/vote', {
                                                                                electionId: election._id,
                                                                                candidateId: candidate._id
                                                                            });
                                                                            // Refetch to update UI
                                                                            const res = await api.get('/elections');
                                                                            setElections(res.data);
                                                                        } catch (err) {
                                                                            console.error(err);
                                                                        }
                                                                    }}
                                                                >
                                                                    {candidate.isVoted ? "Voted" : "Vote"}
                                                                </Button>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </TabsContent>

                {/* Other tabs would filter the list, for now just showing structure */}
                <TabsContent value="active">
                    <p className="text-muted-foreground">Active elections will appear here.</p>
                </TabsContent>
                <TabsContent value="upcoming">
                    <p className="text-muted-foreground">Upcoming elections will appear here.</p>
                </TabsContent>
                <TabsContent value="closed">
                    <p className="text-muted-foreground">Past elections results will appear here.</p>
                </TabsContent>
            </Tabs>
        </div>
    );
}
