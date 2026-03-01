import { useState, useEffect } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Search, Plus, ShoppingBag, Tag, Filter } from 'lucide-react';

export default function Marketplace() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const response = await api.get('/listings');
                console.log('Fetched products:', response.data); // Debug log
                setProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch listings:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchListings();
    }, []);

    const categories = ['All', 'Books', 'Accessories', 'Office', 'Services'];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Legal Marketplace</h1>
                    <p className="text-muted-foreground">
                        Buy and sell legal books, accessories, and office equipment.
                    </p>
                </div>
                <Button onClick={() => navigate('/marketplace/new')}>
                    <Plus className="mr-2 h-4 w-4" /> Sell Item
                </Button>
            </div>

            {/* Search and Filter */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search for books, gowns, furniture..."
                                className="pl-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" className="flex gap-2">
                            <Filter className="h-4 w-4" /> Filters
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="All" className="space-y-6">
                <TabsList>
                    {categories.map(cat => (
                        <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>
                    ))}
                </TabsList>

                {categories.map(cat => (
                    <TabsContent key={cat} value={cat} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products
                                .filter(p => cat === 'All' || p.category === cat)
                                .map((product) => (
                                    <Card
                                        key={product.id}
                                        className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                                        onClick={() => navigate(`/marketplace/${product.id}`)}
                                    >
                                        <div className="aspect-video w-full overflow-hidden bg-muted relative">
                                            <img
                                                src={product.images && product.images.startsWith('/uploads') ? `http://localhost:5000${product.images}` : (product.images || "/placeholder.svg")}
                                                alt={product.title}
                                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                            />
                                            <Badge className="absolute top-2 right-2 bg-background/80 text-foreground hover:bg-background/90 backdrop-blur-sm">
                                                {product.condition}
                                            </Badge>
                                        </div>
                                        <CardHeader className="p-4">
                                            <div className="flex justify-between items-start">
                                                <Badge variant="outline" className="mb-2">{product.category}</Badge>
                                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Tag className="h-3 w-3" /> {product.location}
                                                </span>
                                            </div>
                                            <CardTitle className="line-clamp-2 text-lg">{product.title}</CardTitle>
                                        </CardHeader>
                                        <CardFooter className="p-4 pt-0 flex justify-between items-center">
                                            <span className="text-xl font-bold text-primary">{product.price}</span>
                                            <Button variant="ghost" size="sm" className="gap-2">
                                                <ShoppingBag className="h-4 w-4" /> View
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                ))}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}
