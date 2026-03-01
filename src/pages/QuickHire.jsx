import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { ArrowLeft, Zap, CheckCircle2 } from 'lucide-react';

export default function QuickHire() {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 2000);
    };

    if (submitted) {
        return (
            <div className="max-w-xl mx-auto pt-10">
                <Card className="border-green-500/20 bg-green-500/5">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg">
                            <CheckCircle2 className="h-8 w-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-green-700">Request Sent Successfully!</h2>
                        <p className="text-muted-foreground max-w-md">
                            Your case details have been sent to 5 relevant lawyers in your area. They will review your case and contact you shortly.
                        </p>
                        <Button onClick={() => navigate('/find-lawyer')} className="mt-4">
                            Back to Lawyer Search
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <Button variant="ghost" onClick={() => navigate('/find-lawyer')} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>

            <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-600">
                    <Zap className="h-6 w-6 fill-amber-600" />
                    <span className="font-bold text-sm tracking-wide uppercase">Quick Hire Service</span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Post Your Case</h1>
                <p className="text-muted-foreground">
                    Don't know which lawyer to choose? Fill out this form and we'll match you with the best available experts.
                </p>
            </div>

            <Card>
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>Case Details</CardTitle>
                        <CardDescription>
                            This information will be shared securely with matched lawyers only.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="city">City / Jurisdiction</Label>
                                <select
                                    id="city"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    required
                                >
                                    <option value="">Select City</option>
                                    <option value="Lahore">Lahore</option>
                                    <option value="Islamabad">Islamabad</option>
                                    <option value="Karachi">Karachi</option>
                                    <option value="Multan">Multan</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Case Category</Label>
                                <select
                                    id="category"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Criminal">Criminal Defense</option>
                                    <option value="Civil">Civil Litigation</option>
                                    <option value="Family">Family / Divorce</option>
                                    <option value="Corporate">Corporate / Business</option>
                                    <option value="Property">Property / Real Estate</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="subject">Subject / Title</Label>
                            <Input id="subject" placeholder="e.g., Property dispute in DHA Phase 5" required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Case Description</Label>
                            <Textarea
                                id="description"
                                placeholder="Briefly describe your legal issue..."
                                className="min-h-[150px]"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="budget">Estimated Budget (Optional)</Label>
                            <Input id="budget" placeholder="e.g., Rs. 50,000 - 100,000" />
                        </div>

                        <div className="bg-muted/50 p-4 rounded-lg text-sm text-muted-foreground">
                            <p className="font-semibold mb-1">Note:</p>
                            <p>A small convenience fee of Rs. 500 will be charged for this service to ensure priority matching.</p>
                        </div>

                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => navigate('/find-lawyer')}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading} className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                            {loading ? 'Sending...' : 'Post Case & Pay Rs. 500'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
