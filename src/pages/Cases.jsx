import { useState, useEffect } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    FileText,
    Calendar,
    Clock,
    Upload
} from 'lucide-react';
import useAuthStore from '../store/authStore';
import DocumentUploadModal from '../components/DocumentUploadModal';

export default function Cases() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const { user } = useAuthStore();
    const isClerk = user?.role === 'clerk';
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [selectedCaseId, setSelectedCaseId] = useState(null);

    const [cases, setCases] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [openMenuId, setOpenMenuId] = useState(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setOpenMenuId(null);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleStatusUpdate = async (caseId, newStatus) => {
        try {
            await api.patch(`/cases/${caseId}/status`, { status: newStatus });
            setCases(cases.map(c => c.id === caseId ? { ...c, status: newStatus } : c));
            setOpenMenuId(null);
        } catch (error) {
            console.error('Failed to update status:', error);
        }
    };

    // Fetch cases
    useEffect(() => {
        const fetchCases = async () => {
            try {
                const response = await api.get('/cases');
                // Transform MongoDB data to use 'id' instead of '_id'
                const transformedCases = response.data.map(c => {
                    let clientName = 'N/A';
                    try {
                        if (c.clientDetails) {
                            const parsed = JSON.parse(c.clientDetails);
                            clientName = parsed.name || c.clientDetails;
                        }
                    } catch (e) {
                        clientName = c.clientDetails || 'N/A';
                    }

                    return {
                        id: c._id,
                        title: c.title,
                        client: clientName,
                        type: c.type || 'General',
                        court: c.court || 'N/A',
                        status: c.status || 'Pending',
                        nextHearing: c.nextHearingDate
                            ? new Date(c.nextHearingDate).toLocaleDateString()
                            : 'Not scheduled'
                    };
                });
                setCases(transformedCases);
            } catch (error) {
                console.error('Failed to fetch cases:', error);
            } finally {
                setIsLoading(false);
            }
        };

        if (user) {
            fetchCases();
        }
    }, [user]);

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'active': return 'default'; // Greenish usually
            case 'pending': return 'secondary'; // Gray/Yellowish
            case 'closed': return 'outline'; // Gray
            default: return 'default';
        }
    };

    const handleUploadClick = (caseId) => {
        setSelectedCaseId(caseId);
        setIsUploadModalOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{isClerk ? 'Assigned Cases' : 'My Cases'}</h1>
                    <p className="text-muted-foreground">
                        {isClerk ? 'View and manage documents for cases assigned by Adv. Ali Khan.' : 'Manage and track all your legal cases in one place.'}
                    </p>
                </div>
                {!isClerk && (
                    <Button onClick={() => navigate('/cases/new')}>
                        <Plus className="mr-2 h-4 w-4" /> New Case
                    </Button>
                )}
            </div>

            {/* Filters & Search */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search cases by title, client, or ID..."
                                className="pl-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="flex gap-2">
                                <Filter className="h-4 w-4" />
                                Filter
                            </Button>
                            <Button variant="outline" className="flex gap-2">
                                <Calendar className="h-4 w-4" />
                                Date Range
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Cases Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Case ID</TableHead>
                                <TableHead>Title / Client</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Court</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Next Hearing</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cases.map((c) => (
                                <TableRow
                                    key={c.id}
                                    className="cursor-pointer hover:bg-muted/50"
                                    onClick={() => navigate(`/cases/${c.id}`)}
                                >
                                    <TableCell className="font-medium">{c.id.substring(0, 8)}...</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{c.title}</span>
                                            <span className="text-xs text-muted-foreground">{c.client}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="font-normal">
                                            {c.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{c.court}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusColor(c.status)}>
                                            {c.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 text-sm">
                                            <Calendar className="h-3 w-3 text-muted-foreground" />
                                            {c.nextHearing}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right relative">
                                        {isClerk ? (
                                            <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); handleUploadClick(c.id); }}>
                                                <Upload className="h-4 w-4 mr-2" /> Upload
                                            </Button>
                                        ) : (
                                            <div className="relative inline-block text-left">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setOpenMenuId(openMenuId === c.id ? null : c.id);
                                                    }}
                                                >
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>

                                                {openMenuId === c.id && (
                                                    <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-popover text-popover-foreground ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                                                        <div className="py-1" role="menu" aria-orientation="vertical">
                                                            <button
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                                                                onClick={(e) => { e.stopPropagation(); handleStatusUpdate(c.id, 'Active'); }}
                                                            >
                                                                Mark as Active
                                                            </button>
                                                            <button
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                                                                onClick={(e) => { e.stopPropagation(); handleStatusUpdate(c.id, 'Completed'); }}
                                                            >
                                                                Mark as Completed
                                                            </button>
                                                            <button
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                                                                onClick={(e) => { e.stopPropagation(); handleStatusUpdate(c.id, 'Won'); }}
                                                            >
                                                                Mark as Won
                                                            </button>
                                                            {/* Added 'Lost' option as requested for Overview calculation */}
                                                            <button
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                                                                onClick={(e) => { e.stopPropagation(); handleStatusUpdate(c.id, 'Lost'); }}
                                                            >
                                                                Mark as Lost
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <DocumentUploadModal
                isOpen={isUploadModalOpen}
                onClose={() => setIsUploadModalOpen(false)}
                caseId={selectedCaseId}
            />
        </div>
    );
}
