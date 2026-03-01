import { useState, useEffect } from 'react';
import api from '../lib/api';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, MapPin, Phone, MessageCircle, Share2, Heart, User } from 'lucide-react';

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/listings/${id}`); // listings endpoint matches controller
                setProduct({
                    ...response.data,
                    // Handle image array or single string case
                    images: response.data.images ? [response.data.images] : []
                });
            } catch (error) {
                console.error('Failed to fetch product:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
    if (!product) return <div className="flex justify-center items-center h-screen">Product not found</div>;

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <Button variant="ghost" onClick={() => navigate('/marketplace')} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Marketplace
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-video w-full overflow-hidden rounded-lg border bg-muted">
                        <img
                            src={product.images?.[0]?.startsWith('/uploads') ? `http://localhost:5000${product.images[0]}` : (product.images?.[0] || "/placeholder.svg")}
                            alt={product.title}
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {product.images.map((img, i) => (
                            <div key={i} className="aspect-video w-full overflow-hidden rounded-md border bg-muted cursor-pointer hover:opacity-80">
                                <img src={img.startsWith('/uploads') ? `http://localhost:5000${img}` : img} alt={`View ${i + 1}`} className="object-cover w-full h-full" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-start">
                            <Badge>{product.category}</Badge>
                            <div className="flex gap-2">
                                <Button variant="outline" size="icon">
                                    <Heart className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="icon">
                                    <Share2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
                        <p className="text-2xl font-bold text-primary mt-2">{product.price}</p>
                        <div className="flex items-center gap-2 text-muted-foreground mt-2">
                            <MapPin className="h-4 w-4" /> {product.location} • {product.postedDate}
                        </div>
                    </div>

                    <Card>
                        <CardContent className="p-4 space-y-4">
                            <div className="space-y-2">
                                <h3 className="font-semibold">Description</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {product.description}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-semibold">Condition</h3>
                                <Badge variant="secondary">{product.condition}</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg">Seller Information</CardTitle>
                        </CardHeader>
                        <CardContent className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                <User className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold">{product.seller?.name || 'Unknown Seller'}</h4>
                                <p className="text-xs text-muted-foreground">{product.seller?.email || 'Contact Seller'}</p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-3">
                            <Button className="flex-1">
                                <MessageCircle className="mr-2 h-4 w-4" /> Chat with Seller
                            </Button>
                            <Button variant="outline" className="flex-1">
                                <Phone className="mr-2 h-4 w-4" /> Call Now
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
