import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
    Search,
    MapPin,
    Briefcase,
    Star,
    Filter,
    MessageSquare,
    UserPlus
} from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Network() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [lawyers, setLawyers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLawyers = async () => {
            try {
                const response = await api.get('/users/lawyers');
                // Ensure response data is an array, map to match UI fields if needed
                const mappedLawyers = response.data.map(user => ({
                    id: user._id || user.id,
                    name: user.name,
                    title: user.specialization || 'Legal Professional', // Fallback title
                    location: user.city || 'Pakistan',
                    specialization: user.specialization || 'General Practice',
                    experience: user.experience || 'N/A',
                    rating: user.rating || 0,
                    reviews: user.casesWon || 0, // Using casesWon as proxy for reviews/social proof since reviews aren't in schema
                    image: user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`,
                    available: true // Default to true as verified
                }));
                setLawyers(mappedLawyers);
            } catch (error) {
                console.error("Failed to fetch lawyers:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLawyers();
    }, []);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Professional Network</h1>
                    <p className="text-muted-foreground">
                        Connect with top legal professionals across Pakistan.
                    </p>
                </div>
                <Button>
                    <UserPlus className="mr-2 h-4 w-4" /> Join Network
                </Button>
            </div>

            {/* Search & Filter */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Search by name, specialization, or city..."
                                className="pl-10 h-11"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <select className="h-11 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                <option>All Cities</option>
                                <option>Lahore</option>
                                <option>Karachi</option>
                                <option>Islamabad</option>
                            </select>
                            <select className="h-11 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                <option>All Specializations</option>
                                <option>Constitutional Law</option>
                                <option>Criminal Law</option>
                                <option>Corporate Law</option>
                                <option>Family Law</option>
                            </select>
                            <Button variant="outline" className="h-11 px-4">
                                <Filter className="mr-2 h-4 w-4" /> More Filters
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Lawyers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lawyers.map((lawyer) => (
                    <Card key={lawyer.id} className="hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => navigate(`/network/${lawyer.id}`)}>
                        <CardHeader className="flex flex-row items-start gap-4 pb-2">
                            <div className="relative">
                                <img
                                    src={lawyer.image}
                                    alt={lawyer.name}
                                    className="h-16 w-16 rounded-full object-cover border-2 border-primary/10"
                                />
                                {lawyer.available && (
                                    <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-green-500 border-2 border-background" title="Available for hire"></span>
                                )}
                            </div>
                            <div className="flex-1">
                                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                    {lawyer.name}
                                </CardTitle>
                                <CardDescription className="text-sm font-medium text-foreground/80">
                                    {lawyer.title}
                                </CardDescription>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                    <MapPin className="h-3 w-3" /> {lawyer.location}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pb-2">
                            <div className="flex flex-wrap gap-2 mb-3">
                                <Badge variant="secondary" className="font-normal">
                                    <Briefcase className="mr-1 h-3 w-3" /> {lawyer.specialization}
                                </Badge>
                                <Badge variant="outline" className="font-normal">
                                    {lawyer.experience}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-semibold">{lawyer.rating}</span>
                                <span className="text-muted-foreground">({lawyer.reviews} reviews)</span>
                            </div>
                        </CardContent>
                        <CardFooter className="pt-2">
                            <Button className="w-full" variant="secondary" onClick={(e) => {
                                e.stopPropagation();
                                const currentUserId = useAuthStore.getState().user.id;
                                const partnerId = lawyer.id;
                                const partnerName = lawyer.name;

                                // Generate consistent room ID (e.g. dm-minId-maxId)
                                const sortedIds = [currentUserId, partnerId].sort();
                                const roomId = `dm-${sortedIds[0]}-${sortedIds[1]}`;

                                navigate('/chat', {
                                    state: {
                                        roomId,
                                        partnerId,
                                        partnerName
                                    }
                                });
                            }}>
                                <MessageSquare className="mr-2 h-4 w-4" /> Message
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
