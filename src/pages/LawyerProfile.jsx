import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
    MapPin,
    Briefcase,
    Star,
    MessageSquare,
    Phone,
    Mail,
    Calendar,
    Award,
    ArrowLeft,
    CheckCircle
} from 'lucide-react';

import useAuthStore from '../store/authStore';

export default function LawyerProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const isLitigant = user?.role === 'litigant';

    // Mock Lawyer Data (In real app, fetch by ID)
    const lawyer = {
        id: id,
        name: 'Adv. Ali Khan',
        title: 'Senior Advocate Supreme Court',
        location: 'Lahore, Pakistan',
        specialization: 'Constitutional Law',
        experience: '15+ Years',
        rating: 4.9,
        reviews: 120,
        image: 'https://i.pravatar.cc/150?u=ali',
        available: true,
        bio: 'Advocate Ali Khan is a seasoned legal professional with over 15 years of experience in Constitutional and Civil Law. He has successfully represented clients in numerous high-profile cases before the Supreme Court of Pakistan. Known for his strategic approach and in-depth knowledge of the legal system.',
        education: [
            'LL.M, Harvard Law School (2010)',
            'LL.B, University of Punjab (2007)'
        ],
        languages: ['English', 'Urdu', 'Punjabi'],
        practiceAreas: ['Constitutional Law', 'Civil Litigation', 'Corporate Advisory', 'Arbitration']
    };

    const [isHireModalOpen, setIsHireModalOpen] = useState(false);
    const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
    const [requestSent, setRequestSent] = useState(false);

    const handleHireRequest = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setRequestSent(true);
            setTimeout(() => {
                setIsHireModalOpen(false);
                setRequestSent(false);
            }, 2000);
        }, 1000);
    };

    const handleAppointmentRequest = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setRequestSent(true);
            setTimeout(() => {
                setIsAppointmentModalOpen(false);
                setRequestSent(false);
            }, 2000);
        }, 1000);
    };

    const handleBack = () => {
        if (isLitigant) {
            navigate('/find-lawyer');
        } else {
            navigate('/network');
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <Button variant="ghost" className="mb-4" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to {isLitigant ? 'Find a Lawyer' : 'Network'}
            </Button>

            {/* Profile Header Card */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="relative">
                            <img
                                src={lawyer.image}
                                alt={lawyer.name}
                                className="h-32 w-32 rounded-full object-cover border-4 border-background shadow-lg"
                            />
                            {lawyer.available && (
                                <span className="absolute bottom-2 right-2 h-5 w-5 rounded-full bg-green-500 border-2 border-background" title="Available"></span>
                            )}
                        </div>

                        <div className="flex-1 space-y-2">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold">{lawyer.name}</h1>
                                    <p className="text-lg text-muted-foreground">{lawyer.title}</p>
                                </div>
                                <div className="flex gap-2">
                                    {isLitigant && (
                                        <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0" onClick={() => setIsHireModalOpen(true)}>
                                            Hire Now
                                        </Button>
                                    )}
                                    <Button variant="outline">
                                        <Phone className="mr-2 h-4 w-4" /> Call
                                    </Button>
                                    <Button onClick={() => navigate('/chat')}>
                                        <MessageSquare className="mr-2 h-4 w-4" /> Message
                                    </Button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" /> {lawyer.location}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Briefcase className="h-4 w-4" /> {lawyer.experience} Experience
                                </div>
                                <div className="flex items-center gap-1 text-foreground font-medium">
                                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> {lawyer.rating} ({lawyer.reviews} Reviews)
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-3">
                                {lawyer.practiceAreas.map(area => (
                                    <Badge key={area} variant="secondary">{area}</Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column - Info */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>About</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground leading-relaxed">
                                {lawyer.bio}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Education & Credentials</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {lawyer.education.map((edu, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    <span>{edu}</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Sidebar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Availability</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Monday - Friday</span>
                                <span className="font-medium">9:00 AM - 5:00 PM</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Saturday</span>
                                <span className="font-medium">10:00 AM - 2:00 PM</span>
                            </div>
                            {isLitigant && (
                                <Button variant="outline" className="w-full mt-2" onClick={() => setIsAppointmentModalOpen(true)}>
                                    <Calendar className="mr-2 h-4 w-4" /> Book Appointment
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Languages</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {lawyer.languages.map(lang => (
                                    <Badge key={lang} variant="outline">{lang}</Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Verified Status</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-green-600">
                                <CheckCircle className="h-4 w-4" /> Bar Council Verified
                            </div>
                            <div className="flex items-center gap-2 text-sm text-green-600">
                                <CheckCircle className="h-4 w-4" /> ID Verified
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Hire Modal */}
            <Dialog open={isHireModalOpen} onOpenChange={setIsHireModalOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Hire {lawyer.name}</DialogTitle>
                        <DialogDescription>
                            Send a formal request to hire this lawyer for your case. They will review and accept/reject your request.
                        </DialogDescription>
                    </DialogHeader>
                    {requestSent ? (
                        <div className="flex flex-col items-center justify-center py-6 text-center space-y-2">
                            <div className="h-12 w-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                            <h3 className="font-semibold text-lg">Request Sent!</h3>
                            <p className="text-muted-foreground text-sm">The lawyer has been notified.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleHireRequest} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="caseTitle">Case Title</Label>
                                <Input id="caseTitle" placeholder="e.g., Property Dispute" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="caseDesc">Case Description</Label>
                                <Textarea id="caseDesc" placeholder="Briefly describe your case..." required />
                            </div>
                            <DialogFooter>
                                <Button type="submit">Send Request</Button>
                            </DialogFooter>
                        </form>
                    )}
                </DialogContent>
            </Dialog>

            {/* Appointment Modal */}
            <Dialog open={isAppointmentModalOpen} onOpenChange={setIsAppointmentModalOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Book Appointment</DialogTitle>
                        <DialogDescription>
                            Schedule a consultation with {lawyer.name}.
                        </DialogDescription>
                    </DialogHeader>
                    {requestSent ? (
                        <div className="flex flex-col items-center justify-center py-6 text-center space-y-2">
                            <div className="h-12 w-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                            <h3 className="font-semibold text-lg">Booking Requested!</h3>
                            <p className="text-muted-foreground text-sm">Waiting for lawyer's confirmation.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleAppointmentRequest} className="space-y-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="date">Date</Label>
                                    <Input id="date" type="date" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="time">Time</Label>
                                    <Input id="time" type="time" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reason">Reason for Visit</Label>
                                <Input id="reason" placeholder="e.g., Initial Consultation" required />
                            </div>
                            <DialogFooter>
                                <Button type="submit">Request Appointment</Button>
                            </DialogFooter>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
