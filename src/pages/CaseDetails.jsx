import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
    ArrowLeft,
    Calendar,
    MapPin,
    FileText,
    Clock,
    MoreHorizontal,
    Download,
    Upload,
    Gavel
} from 'lucide-react';

export default function CaseDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [caseData, setCaseData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCaseDetails = async () => {
            try {
                const response = await api.get(`/cases/${id}`);
                const data = response.data;

                // Helper to parse details
                const parseDetails = (detailsStr) => {
                    try {
                        if (!detailsStr) return null;
                        return JSON.parse(detailsStr);
                    } catch (e) {
                        return { name: detailsStr }; // Fallback if it's just a plain string
                    }
                };

                const clientDetails = parseDetails(data.clientDetails);
                const opponentDetails = parseDetails(data.opponentDetails);

                // Transform data to match UI expectations
                const transformedData = {
                    id: data._id || id,
                    title: data.title,
                    client: clientDetails?.name || 'N/A',
                    clientContact: clientDetails?.contact,
                    clientCnic: clientDetails?.cnic,
                    opponent: opponentDetails?.name || 'N/A',
                    opponentLawyer: opponentDetails?.lawyer || 'N/A',
                    type: data.type || 'General',
                    court: data.court || 'N/A',
                    status: data.status || 'Pending',
                    judge: 'Justice Ayesha Malik', // Mock for now
                    nextHearing: data.nextHearingDate ? new Date(data.nextHearingDate).toLocaleDateString() : 'Not scheduled',
                    description: data.description || 'No description available',
                    documents: data.documents?.map(doc => ({
                        id: doc._id,
                        name: doc.title || 'Untitled Document',
                        type: doc.type || 'PDF',
                        size: 'N/A', // Mock
                        date: new Date(doc.uploadedAt).toLocaleDateString(),
                        fileUrl: doc.fileUrl ? `http://localhost:5000${doc.fileUrl}` : null
                    })) || [],
                    hearings: data.proceedings?.map(proc => ({
                        id: proc._id,
                        date: new Date(proc.hearingDate).toLocaleDateString(),
                        title: proc.orderText || 'Hearing',
                        status: proc.nextDate ? 'Completed' : 'Scheduled',
                        notes: proc.orderText
                    })) || []
                };

                setCaseData(transformedData);
            } catch (error) {
                console.error('Failed to fetch case details:', error);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchCaseDetails();
        }
    }, [id]);

    const [isUploading, setIsUploading] = useState(false);

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        setIsUploading(true);
        try {
            await api.post(`/cases/${id}/documents`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            // Refresh case details
            const response = await api.get(`/cases/${id}`);
            const data = response.data;

            // Helper to parse details (duplicated from useEffect, could be refactored)
            const parseDetails = (detailsStr) => {
                try {
                    if (!detailsStr) return null;
                    return JSON.parse(detailsStr);
                } catch (e) {
                    return { name: detailsStr };
                }
            };
            const clientDetails = parseDetails(data.clientDetails);
            const opponentDetails = parseDetails(data.opponentDetails);

            setCaseData({
                id: data._id || id,
                title: data.title,
                client: clientDetails?.name || 'N/A',
                clientContact: clientDetails?.contact,
                clientCnic: clientDetails?.cnic,
                opponent: opponentDetails?.name || 'N/A',
                opponentLawyer: opponentDetails?.lawyer || 'N/A',
                type: data.type || 'General',
                court: data.court || 'N/A',
                status: data.status || 'Pending',
                judge: 'Justice Ayesha Malik',
                nextHearing: data.nextHearingDate ? new Date(data.nextHearingDate).toLocaleDateString() : 'Not scheduled',
                description: data.description || 'No description available',
                documents: data.documents?.map(doc => ({
                    id: doc._id,
                    name: doc.title || file.name, // Use uploaded file name if title missing
                    type: doc.type || 'Document',
                    size: 'N/A', // Backend doesn't store size yet
                    date: new Date(doc.uploadedAt).toLocaleDateString(),
                    fileUrl: doc.fileUrl ? `http://localhost:5000${doc.fileUrl}` : null
                })) || [],
                hearings: data.proceedings?.map(proc => ({
                    id: proc._id,
                    date: new Date(proc.hearingDate).toLocaleDateString(),
                    title: proc.orderText || 'Hearing',
                    status: proc.nextDate ? 'Completed' : 'Scheduled',
                    notes: proc.orderText
                })) || []
            });
        } catch (error) {
            console.error('Failed to upload document:', error);
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!caseData) {
        return <div className="flex items-center justify-center h-screen">Case not found</div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => navigate('/cases')}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-bold tracking-tight">{caseData.title}</h1>
                        <Badge variant={caseData.status === 'Active' ? 'default' : 'secondary'}>
                            {caseData.status}
                        </Badge>
                    </div>
                    <p className="text-muted-foreground flex items-center gap-2 text-sm mt-1">
                        <span className="font-mono">{caseData.id}</span> • {caseData.type} • {caseData.client}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Edit Case</Button>
                    <div className="relative">
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={handleFileUpload}
                            disabled={isUploading}
                        />
                        <Button
                            disabled={isUploading}
                            onClick={() => document.getElementById('file-upload').click()}
                        >
                            {isUploading ? 'Uploading...' : 'Add Document'}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column - Details & Tabs */}
                <div className="md:col-span-2 space-y-6">
                    <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="overview">Overview</TabsTrigger>
                            <TabsTrigger value="documents">Documents</TabsTrigger>
                            <TabsTrigger value="hearings">Hearings</TabsTrigger>
                        </TabsList>

                        {/* Overview Tab */}
                        <TabsContent value="overview" className="space-y-4 mt-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Case Summary</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {caseData.description}
                                    </p>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-2 gap-4">
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground">Next Hearing</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-primary" />
                                            <span className="text-lg font-bold">{caseData.nextHearing}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground">Presiding Judge</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center gap-2">
                                            <Gavel className="h-4 w-4 text-primary" />
                                            <span className="text-lg font-bold">{caseData.judge}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        {/* Documents Tab */}
                        <TabsContent value="documents" className="space-y-4 mt-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Case Files</CardTitle>
                                    <CardDescription>Legal documents, evidence, and filings.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {caseData.documents.length === 0 ? (
                                            <p className="text-sm text-muted-foreground text-center py-4">No documents uploaded yet.</p>
                                        ) : (
                                            caseData.documents.map((doc) => (
                                                <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                                                            <FileText className="h-5 w-5" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-sm">{doc.name}</p>
                                                            <p className="text-xs text-muted-foreground">{doc.type} • {doc.size || 'N/A'} • {doc.date}</p>
                                                        </div>
                                                    </div>
                                                    {doc.fileUrl && (
                                                        <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer">
                                                            <Button variant="ghost" size="icon">
                                                                <Download className="h-4 w-4" />
                                                            </Button>
                                                        </a>
                                                    )}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Hearings Tab */}
                        <TabsContent value="hearings" className="space-y-4 mt-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Hearing History</CardTitle>
                                    <CardDescription>Past and upcoming court proceedings.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="relative border-l border-muted ml-4 space-y-8 pb-4">
                                        {caseData.hearings.map((hearing) => (
                                            <div key={hearing.id} className="relative pl-6">
                                                <div className={`absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-background ${hearing.status === 'Scheduled' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold text-sm">{hearing.date}</span>
                                                        <Badge variant={hearing.status === 'Scheduled' ? 'default' : 'outline'} className="text-[10px]">
                                                            {hearing.status}
                                                        </Badge>
                                                    </div>
                                                    <p className="font-medium">{hearing.title}</p>
                                                    {hearing.notes && (
                                                        <p className="text-sm text-muted-foreground">{hearing.notes}</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Right Column - Info Sidebar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Case Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Court</span>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">{caseData.court}</span>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Client</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">
                                        {caseData.client[0]}
                                    </div>
                                    <span className="font-medium">{caseData.client}</span>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Opposing Counsel</span>
                                <span className="font-medium">{caseData.opponentLawyer}</span>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Opponent Party</span>
                                <span className="font-medium">{caseData.opponent}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
