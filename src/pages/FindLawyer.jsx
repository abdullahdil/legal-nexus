import { useState, useEffect } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Search, MapPin, Star, Filter, Briefcase, Zap } from 'lucide-react';

export default function FindLawyer() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCity, setSelectedCity] = useState('All');
    const [selectedSpecialization, setSelectedSpecialization] = useState('All');

    const [lawyers, setLawyers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLawyers = async () => {
            try {
                const response = await api.get('/users/lawyers');
                setLawyers(response.data);
            } catch (error) {
                console.error('Failed to fetch lawyers:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchLawyers();
    }, []);

    const cities = ['All', 'Lahore', 'Islamabad', 'Karachi', 'Multan', 'Peshawar'];
    const specializations = ['All', 'Criminal Law', 'Civil Law', 'Family Law', 'Corporate Law', 'Tax Law'];

    const filteredLawyers = lawyers.filter(lawyer => {
        const matchesSearch = lawyer.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCity = selectedCity === 'All' || lawyer.city === selectedCity;
        const matchesSpec = selectedSpecialization === 'All' || lawyer.specialization === selectedSpecialization;
        return matchesSearch && matchesCity && matchesSpec;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Find a Lawyer</h1>
                    <p className="text-muted-foreground">
                        Search and hire the best legal experts for your case.
                    </p>
                </div>
                <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0" onClick={() => navigate('/quick-hire')}>
                    <Zap className="mr-2 h-4 w-4" /> Quick Hire (Post Case)
                </Button>
            </div>

            {/* Search & Filters */}
            <Card>
                <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2 relative">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Search by name..."
                                className="pl-10 h-11"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div>
                            <select
                                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                value={selectedCity}
                                onChange={(e) => setSelectedCity(e.target.value)}
                            >
                                {cities.map(city => <option key={city} value={city}>{city === 'All' ? 'All Cities' : city}</option>)}
                            </select>
                        </div>
                        <div>
                            <select
                                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                value={selectedSpecialization}
                                onChange={(e) => setSelectedSpecialization(e.target.value)}
                            >
                                {specializations.map(spec => <option key={spec} value={spec}>{spec === 'All' ? 'All Specializations' : spec}</option>)}
                            </select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Lawyers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLawyers.map((lawyer) => (
                    <Card key={lawyer.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                        <CardHeader className="flex flex-row items-start gap-4 pb-2">
                            <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/10">
                                <img src={lawyer.image} alt={lawyer.name} className="h-full w-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg">{lawyer.name}</h3>
                                    {lawyer.isVerified && <Badge variant="secondary" className="text-xs">Verified</Badge>}
                                </div>
                                <p className="text-sm text-primary font-medium">{lawyer.specialization}</p>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                    <MapPin className="h-3 w-3" /> {lawyer.city}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pb-2">
                            <div className="grid grid-cols-2 gap-4 py-2 border-t border-b mb-4">
                                <div className="text-center">
                                    <p className="text-xs text-muted-foreground">Experience</p>
                                    <p className="font-semibold">{lawyer.experience}</p>
                                </div>
                                <div className="text-center border-l">
                                    <p className="text-xs text-muted-foreground">Rating</p>
                                    <div className="flex items-center justify-center gap-1 font-semibold">
                                        {lawyer.rating} <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                Specializes in {lawyer.specialization} with a proven track record of {lawyer.casesWon}+ successful cases.
                            </p>
                        </CardContent>
                        <CardFooter className="pt-4">
                            <Button className="w-full" onClick={() => navigate(`/network/${lawyer.id}`)}>
                                View Profile & Hire
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
