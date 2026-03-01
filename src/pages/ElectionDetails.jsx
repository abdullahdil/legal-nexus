import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import { ArrowLeft, CheckCircle2, AlertCircle, Calendar, Clock, Lock } from 'lucide-react';

export default function ElectionDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [hasVoted, setHasVoted] = useState(false);
    const [election, setElection] = useState(null);

    // Mock Data (Should match Elections.jsx)
    const electionsData = [
        {
            id: 1,
            title: 'Punjab Bar Council Election 2024',
            association: 'Punjab Bar Council',
            status: 'Active',
            description: 'Annual elections for the Punjab Bar Council. Cast your vote for the provincial representation.',
            candidates: [
                { id: 1, name: 'Adv. M. Akram', party: 'Professional Group', manifesto: 'Focus on lawyer welfare and digital courts.' },
                { id: 2, name: 'Adv. Sarah Khan', party: 'Independent', manifesto: 'Transparency in judicial appointments.' },
                { id: 3, name: 'Adv. Bilal Ahmed', party: 'Progressive Alliance', manifesto: 'Better facilities for young lawyers.' },
            ]
        },
        {
            id: 2,
            title: 'Lahore High Court Bar Association Annual Election',
            association: 'LHC Bar Association',
            status: 'Upcoming',
            startDate: '2024-06-01',
            description: 'Upcoming elections for the LHC Bar Association. Nominations are currently being vetted.',
            candidates: [] // Candidates not finalized yet
        },
        {
            id: 3,
            title: 'Islamabad District Bar Election 2023',
            association: 'Islamabad District Bar',
            status: 'Closed',
            description: 'Past election results for the Islamabad District Bar.',
            results: [
                { id: 1, name: 'Adv. Tariq Mehmood', party: 'Democratic Panel', votes: 2400, percentage: 45 },
                { id: 2, name: 'Adv. Asma Jahangir Group', party: 'Liberal Front', votes: 1800, percentage: 33 },
                { id: 3, name: 'Adv. Other', party: 'Independent', votes: 1200, percentage: 22 },
            ]
        }
    ];

    useEffect(() => {
        const foundElection = electionsData.find(e => e.id === parseInt(id));
        if (foundElection) {
            setElection(foundElection);
        } else {
            // Handle not found
            navigate('/elections');
        }
    }, [id, navigate]);

    const handleVote = () => {
        if (selectedCandidate) {
            setHasVoted(true);
            // API call to submit vote would go here
        }
    };

    if (!election) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Button variant="ghost" onClick={() => navigate('/elections')} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Elections
            </Button>

            <div className="space-y-2">
                <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold tracking-tight">{election.title}</h1>
                    <Badge variant={election.status === 'Active' ? 'default' : 'secondary'}>{election.status}</Badge>
                </div>
                <p className="text-muted-foreground">
                    {election.description}
                </p>
            </div>

            {/* ACTIVE ELECTION VIEW */}
            {election.status === 'Active' && (
                !hasVoted ? (
                    <Card>
                        <CardHeader>
                            <CardTitle>Candidates</CardTitle>
                            <CardDescription>Select one candidate from the list below. This is an unofficial poll.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate} className="space-y-4">
                                {election.candidates.map((candidate) => (
                                    <div key={candidate.id} className={`flex items-start space-x-4 p-4 rounded-lg border transition-colors ${selectedCandidate === candidate.id.toString() ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'}`}>
                                        <RadioGroupItem value={candidate.id.toString()} id={`c-${candidate.id}`} className="mt-1" />
                                        <div className="flex-1 space-y-1">
                                            <Label htmlFor={`c-${candidate.id}`} className="text-base font-semibold cursor-pointer">
                                                {candidate.name}
                                            </Label>
                                            <p className="text-sm font-medium text-primary">{candidate.party}</p>
                                            <p className="text-sm text-muted-foreground">{candidate.manifesto}</p>
                                        </div>
                                    </div>
                                ))}
                            </RadioGroup>
                        </CardContent>
                        <CardFooter className="flex justify-end pt-6">
                            <Button size="lg" disabled={!selectedCandidate} onClick={handleVote}>
                                Submit Vote
                            </Button>
                        </CardFooter>
                    </Card>
                ) : (
                    <Card className="border-primary/50 bg-primary/5">
                        <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                            <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                                <CheckCircle2 className="h-8 w-8" />
                            </div>
                            <h2 className="text-2xl font-bold">Vote Recorded!</h2>
                            <p className="text-muted-foreground max-w-md">
                                Thank you for participating. You can change your vote until the election closes.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button variant="outline" onClick={() => setHasVoted(false)}>Change Vote</Button>
                                <Button onClick={() => navigate('/elections')}>Back to List</Button>
                            </div>
                        </CardContent>
                    </Card>
                )
            )}

            {/* UPCOMING ELECTION VIEW */}
            {election.status === 'Upcoming' && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-6">
                        <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center">
                            <Clock className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold">Voting Starts Soon</h2>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                This election is scheduled to begin on <span className="font-semibold text-foreground">{election.startDate}</span>.
                                Candidate lists and manifestos will be available 48 hours before voting starts.
                            </p>
                        </div>
                        <Button variant="outline" onClick={() => navigate('/elections')}>
                            Remind Me
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* CLOSED ELECTION VIEW */}
            {election.status === 'Closed' && (
                <Card>
                    <CardHeader>
                        <CardTitle>Election Results</CardTitle>
                        <CardDescription>Final results for this election.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {election.results.map((result) => (
                            <div key={result.id} className="space-y-2">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="font-semibold">{result.name}</p>
                                        <p className="text-sm text-muted-foreground">{result.party}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg">{result.percentage}%</p>
                                        <p className="text-xs text-muted-foreground">{result.votes.toLocaleString()} votes</p>
                                    </div>
                                </div>
                                <Progress value={result.percentage} className="h-2" />
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter className="bg-muted/50 p-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground w-full justify-center">
                            <Lock className="h-4 w-4" />
                            <span>This election is closed. Results are final.</span>
                        </div>
                    </CardFooter>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" /> Voting Rules
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>• You must be a verified member of the relevant Bar Association to vote.</p>
                    <p>• You can cast only one vote per election.</p>
                    <p>• This is an opinion poll and does not replace the official paper ballot.</p>
                </CardContent>
            </Card>
        </div>
    );
}
