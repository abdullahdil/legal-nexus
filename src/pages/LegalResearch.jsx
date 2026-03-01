import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
    Search,
    Filter,
    BookOpen,
    FileText,
    Scale,
    Download,
    Bookmark,
    Share2
} from 'lucide-react';

export default function LegalResearch() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const [caseLaws, setCaseLaws] = useState([]);
    const [bareActs, setBareActs] = useState([]);
    const [loading, setLoading] = useState(false);

    // Initial Fetch
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (query = '') => {
        setLoading(true);
        try {
            const [casesRes, actsRes] = await Promise.all([
                api.get(`/research/caselaws?search=${query}`),
                api.get(`/research/acts?search=${query}`)
            ]);
            setCaseLaws(casesRes.data);
            setBareActs(actsRes.data);
        } catch (error) {
            console.error("Failed to fetch research details", error);
        } finally {
            setLoading(false);
        }
    };

    // Upload State
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [newAct, setNewAct] = useState({
        title: '',
        category: 'Civil',
        isMajorAct: false
    });
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileSelect = (e) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleUploadAct = async (e) => {
        e.preventDefault();
        if (!selectedFile || !newAct.title) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('title', newAct.title);
        formData.append('category', newAct.category);
        formData.append('isMajorAct', newAct.isMajorAct);
        formData.append('file', selectedFile);

        try {
            await api.post('/research/acts', formData);
            setIsUploadOpen(false);
            setNewAct({ title: '', category: 'Civil', isMajorAct: false });
            setSelectedFile(null);
            fetchData(); // Refresh list
        } catch (error) {
            console.error('Failed to upload act:', error);
        } finally {
            setUploading(false);
        }
    };

    // We handle court forms as static for now or fetch if API exists (Not implemented yet in backend controller shown)
    const courtForms = [
        { id: 1, title: 'Bail Application Form', category: 'Criminal', format: 'PDF/Word' },
        { id: 2, title: 'Power of Attorney (Vakalatnama)', category: 'General', format: 'PDF' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Legal Research Hub</h1>
                <p className="text-muted-foreground">
                    Access Case Laws, Bare Acts, and Mandatory Court Forms.
                </p>
            </div>

            <Tabs defaultValue="caselaws" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="caselaws" className="flex items-center gap-2">
                        <Scale className="h-4 w-4" /> Case Laws
                    </TabsTrigger>
                    <TabsTrigger value="acts" className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" /> Bare Acts Library
                    </TabsTrigger>
                    <TabsTrigger value="forms" className="flex items-center gap-2">
                        <FileText className="h-4 w-4" /> Court Forms
                    </TabsTrigger>
                </TabsList>

                {/* Global Search Bar */}
                <Card>
                    <CardContent className="p-6">
                        <div className="flex gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <Input
                                    placeholder="Search keywords, citations, or act names..."
                                    className="pl-10 h-11"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <Button className="h-11 px-8" onClick={() => fetchData(searchQuery)}>Search</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Case Laws Tab */}
                <TabsContent value="caselaws" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {/* Filters Sidebar */}
                        <Card className="md:col-span-1 h-fit">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Filter className="h-4 w-4" /> Filters
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Court</label>
                                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        <option>All Courts</option>
                                        <option>Supreme Court</option>
                                        <option>Lahore High Court</option>
                                        <option>Sindh High Court</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Year</label>
                                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        <option>All Years</option>
                                        <option>2023</option>
                                        <option>2022</option>
                                        <option>2021</option>
                                    </select>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Results List */}
                        <div className="md:col-span-3 space-y-4">
                            {caseLaws.map((item) => (
                                <Card
                                    key={item._id}
                                    className="hover:shadow-md transition-shadow cursor-pointer group"
                                    onClick={() => navigate(`/research/${item._id}`)}
                                >
                                    <CardContent className="p-6">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className="font-mono text-xs">{item.citation}</Badge>
                                                    <span className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString()}</span>
                                                </div>
                                                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                                                    {item.title}
                                                </h3>
                                                <p className="text-sm font-medium text-primary">{item.court}</p>
                                                <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                                                    {item.summary}
                                                </p>
                                                <div className="flex gap-2 mt-3">
                                                    {item.keywords && item.keywords.map(tag => (
                                                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                {item.fileUrl && (
                                                    <a
                                                        href={`http://localhost:5000${encodeURI(item.fileUrl)}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <Button variant="ghost" size="icon" title="Download Judgment">
                                                            <Download className="h-4 w-4" />
                                                        </Button>
                                                    </a>
                                                )}
                                                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                                                    <Bookmark className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                                                    <Share2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </TabsContent>

                {/* Bare Acts Tab */}
                <TabsContent value="acts" className="space-y-4">
                    <div className="flex justify-end mb-4">
                        <Button onClick={() => setIsUploadOpen(!isUploadOpen)}>
                            {isUploadOpen ? 'Cancel Upload' : 'Upload Bare Act'}
                        </Button>
                    </div>

                    {isUploadOpen && (
                        <Card className="mb-6 border-dashed border-2">
                            <CardHeader>
                                <CardTitle className="text-base">Upload New Act</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleUploadAct} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Act Title</label>
                                            <Input
                                                placeholder="e.g. The Contract Act, 1872"
                                                value={newAct.title}
                                                onChange={(e) => setNewAct({ ...newAct, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Category</label>
                                            <select
                                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                                value={newAct.category}
                                                onChange={(e) => setNewAct({ ...newAct, category: e.target.value })}
                                            >
                                                <option value="Civil">Civil</option>
                                                <option value="Criminal">Criminal</option>
                                                <option value="Family">Family</option>
                                                <option value="Corporate">Corporate</option>
                                                <option value="Tax">Tax</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                id="major"
                                                checked={newAct.isMajorAct}
                                                onChange={(e) => setNewAct({ ...newAct, isMajorAct: e.target.checked })}
                                                className="rounded border-gray-300"
                                            />
                                            <label htmlFor="major" className="text-sm">Is Major Act?</label>
                                        </div>
                                        <div className="flex-1">
                                            <Input type="file" accept="application/pdf" onChange={handleFileSelect} required />
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <Button type="submit" disabled={uploading}>
                                            {uploading ? 'Uploading...' : 'Upload Document'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bareActs.map((act) => (
                            <Card key={act._id} className="hover:shadow-md transition-shadow">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <Badge variant={act.isMajorAct ? 'default' : 'secondary'}>{act.isMajorAct ? 'Major Act' : 'Minor Act'}</Badge>
                                        <Badge variant="outline">{act.category}</Badge>
                                    </div>
                                    <CardTitle className="text-lg mt-2">{act.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="text-sm text-muted-foreground">{act.downloads} downloads</span>
                                        {act.fileUrl ? (
                                            <a href={`http://localhost:5000${act.fileUrl}`} target="_blank" rel="noopener noreferrer">
                                                <Button variant="outline" size="sm">
                                                    <Download className="mr-2 h-4 w-4" /> Download
                                                </Button>
                                            </a>
                                        ) : (
                                            <Button variant="outline" size="sm" disabled>
                                                <Download className="mr-2 h-4 w-4" /> Unavailable
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* Court Forms Tab */}
                <TabsContent value="forms" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {courtForms.map((form) => (
                            <Card key={form.id} className="hover:shadow-md transition-shadow">
                                <CardHeader className="pb-2">
                                    <Badge variant="outline" className="w-fit">{form.category}</Badge>
                                    <CardTitle className="text-lg mt-2">{form.title}</CardTitle>
                                    <CardDescription>Format: {form.format}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button className="w-full" variant="secondary">
                                        <Download className="mr-2 h-4 w-4" /> Download Form
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

            </Tabs>
        </div>
    );
}
