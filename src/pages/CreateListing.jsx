import { useState } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea'; // Assuming you have this or use standard textarea
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { ArrowLeft, Upload, Image as ImageIcon } from 'lucide-react';

export default function CreateListing() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData(e.target);
            // Append the image file if selected. 
            // Note: FormData(e.target) already includes inputs by name, 
            // so we add the file manually if the input isn't inside the form logic or requires specific handling.
            // But here we will add a hidden input to the form, OR append manually. 
            // Appending manually is cleaner for the 'image' key if we manage state.
            if (image) {
                formData.set('image', image);
            }

            // We don't need to manually construct the object if we trust FormData, 
            // but let's be explicit to match backend expectations if needed.
            // However, axios + FormData works automatically.

            console.log('Submitting form data...');

            await api.post('/listings', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            navigate('/marketplace');
        } catch (error) {
            console.error('Failed to create listing:', error);
            alert('Failed to create listing');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <Button variant="ghost" onClick={() => navigate('/marketplace')} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Cancel
            </Button>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Create New Listing</h1>
                <p className="text-muted-foreground">
                    Sell your legal books, accessories, or office equipment to the community.
                </p>
            </div>

            <Card>
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>Item Details</CardTitle>
                        <CardDescription>Provide accurate information to sell faster.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">

                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" name="title" placeholder="e.g., Complete Set of PLD 2020" required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <select
                                    id="category"
                                    name="category"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Books">Books</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Office">Office Equipment</option>
                                    <option value="Services">Services</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="condition">Condition</Label>
                                <select
                                    id="condition"
                                    name="condition"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    required
                                >
                                    <option value="">Select Condition</option>
                                    <option value="New">New</option>
                                    <option value="Used - Like New">Used - Like New</option>
                                    <option value="Used - Good">Used - Good</option>
                                    <option value="Used - Fair">Used - Fair</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="price">Price (PKR)</Label>
                                <Input id="price" name="price" type="number" placeholder="0.00" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" name="location" placeholder="City, Area" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Describe your item..."
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Photos</Label>
                            <div
                                className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer relative"
                                onClick={() => document.getElementById('image-upload').click()}
                            >
                                {preview ? (
                                    <img src={preview} alt="Preview" className="mx-auto h-48 object-contain" />
                                ) : (
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Upload className="h-5 w-5" />
                                        </div>
                                        <p className="text-sm font-medium">Click to upload or drag and drop</p>
                                        <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                                    </div>
                                )}
                                <input
                                    id="image-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </div>
                        </div>

                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => navigate('/marketplace')}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Publishing...' : 'Publish Listing'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
