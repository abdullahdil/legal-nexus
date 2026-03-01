import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import api from '../lib/api';
import useAuthStore from '../store/authStore';

// Validation Schemas
const step1Schema = z.object({
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

const roles = [
    {
        id: 'lawyer',
        title: 'Lawyer',
        icon: '⚖️',
        description: 'Represent clients and provide legal counsel.',
    },
    {
        id: 'litigant',
        title: 'Litigant',
        icon: '👤',
        description: 'Seeking legal assistance or involved in a case.',
    },
    {
        id: 'clerk',
        title: 'Law Clerk',
        icon: '📝',
        description: 'Assist lawyers and judges with legal research.',
    },
];

export default function Register() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        role: '',
    });
    const [lawyerResults, setLawyerResults] = useState([]);

    // Step 1 Form
    const {
        register,
        handleSubmit,
        formState: { errors },
        trigger,
    } = useForm({
        resolver: zodResolver(step1Schema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
        }
    });

    const onStep1Submit = async (data) => {
        setFormData({ ...formData, ...data });
        setStep(2);
    };

    const handleRoleSelect = (roleId) => {
        setFormData({ ...formData, role: roleId });
    };

    const handleNextStep = () => {
        if (step === 2 && formData.role) {
            setStep(3);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 px-4 py-8">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex space-x-2">
                            {[1, 2, 3].map((s) => (
                                <div
                                    key={s}
                                    className={`h-2 w-16 rounded-full transition-colors ${s <= step ? 'bg-primary' : 'bg-muted'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                            Step {step} of 3
                        </span>
                    </div>
                    <CardTitle className="text-2xl text-center">
                        {step === 1 && 'Create your Account'}
                        {step === 2 && 'Select your Role'}
                        {step === 3 && 'Complete Profile'}
                    </CardTitle>
                    <CardDescription className="text-center">
                        {step === 1 && 'Enter your basic details to get started'}
                        {step === 2 && 'Choose how you will use Pakistan Legal Nexus'}
                        {step === 3 && 'Provide additional details for verification'}
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {/* Step 1: Basic Info */}
                    {step === 1 && (
                        <form id="step1-form" onSubmit={handleSubmit(onStep1Submit)} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" {...register('firstName')} placeholder="John" />
                                    {errors.firstName && <p className="text-sm text-destructive">{errors.firstName.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" {...register('lastName')} placeholder="Doe" />
                                    {errors.lastName && <p className="text-sm text-destructive">{errors.lastName.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" {...register('email')} placeholder="john@example.com" />
                                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" {...register('password')} placeholder="••••••••" />
                                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input id="confirmPassword" type="password" {...register('confirmPassword')} placeholder="••••••••" />
                                {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
                            </div>
                        </form>
                    )}

                    {/* Step 2: Role Selection */}
                    {step === 2 && (
                        <div className="grid md:grid-cols-3 gap-4">
                            {roles.map((role) => (
                                <div
                                    key={role.id}
                                    onClick={() => handleRoleSelect(role.id)}
                                    className={`cursor-pointer rounded-lg border-2 p-4 transition-all hover:border-primary ${formData.role === role.id
                                        ? 'border-primary bg-primary/5 ring-2 ring-primary ring-offset-2'
                                        : 'border-muted bg-card'
                                        }`}
                                >
                                    <div className="mb-2 text-4xl">{role.icon}</div>
                                    <h3 className="font-semibold mb-1">{role.title}</h3>
                                    <p className="text-sm text-muted-foreground">{role.description}</p>
                                    {formData.role === role.id && (
                                        <div className="mt-2 flex justify-end">
                                            <Badge variant="default" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                                                ✓
                                            </Badge>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Step 3: Verification Details */}
                    {step === 3 && (
                        <div className="space-y-4">
                            <div className="text-center mb-6">
                                <div className="text-4xl mb-2">{roles.find(r => r.id === formData.role)?.icon}</div>
                                <h3 className="text-xl font-semibold">
                                    {formData.role === 'lawyer' && 'Lawyer Verification'}
                                    {formData.role === 'litigant' && 'Litigant Details'}
                                    {formData.role === 'clerk' && 'Law Clerk Profile'}
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    Please provide the following details to verify your identity.
                                </p>
                            </div>

                            {/* Lawyer Fields */}
                            {formData.role === 'lawyer' && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="barLicense">Bar Council License Number</Label>
                                        <Input
                                            id="barLicense"
                                            placeholder="e.g., PB-12345"
                                            value={formData.barLicense || ''}
                                            onChange={(e) => setFormData({ ...formData, barLicense: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="cnic">CNIC Number</Label>
                                        <Input
                                            id="cnic"
                                            placeholder="e.g., 35202-1234567-1"
                                            value={formData.cnic || ''}
                                            onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="barAssociation">Bar Association Membership</Label>
                                        <Input
                                            id="barAssociation"
                                            placeholder="e.g., Lahore High Court Bar Association"
                                            value={formData.barAssociation || ''}
                                            onChange={(e) => setFormData({ ...formData, barAssociation: e.target.value })}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Litigant Fields */}
                            {formData.role === 'litigant' && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="cnic">CNIC Number</Label>
                                        <Input
                                            id="cnic"
                                            placeholder="e.g., 35202-1234567-1"
                                            value={formData.cnic || ''}
                                            onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input
                                            id="phone"
                                            placeholder="e.g., 0300-1234567"
                                            value={formData.phone || ''}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Law Clerk Fields */}
                            {formData.role === 'clerk' && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="cnic">CNIC Number</Label>
                                        <Input
                                            id="cnic"
                                            placeholder="e.g., 35202-1234567-1"
                                            value={formData.cnic || ''}
                                            onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="associatedLawyer">Associated Lawyer/Chamber</Label>
                                        <div className="relative">
                                            <Input
                                                id="associatedLawyer"
                                                placeholder="Search for your lawyer..."
                                                value={formData.associatedLawyerName || ''}
                                                onChange={async (e) => {
                                                    const query = e.target.value;
                                                    setFormData({ ...formData, associatedLawyerName: query, associatedLawyerId: null });
                                                    if (query.length > 2) {
                                                        try {
                                                            const res = await api.get(`/users/search?query=${query}`);
                                                            setLawyerResults(res.data);
                                                        } catch (err) {
                                                            console.error("Failed to search lawyers", err);
                                                        }
                                                    } else {
                                                        setLawyerResults([]);
                                                    }
                                                }}
                                            />
                                            {lawyerResults.length > 0 && !formData.associatedLawyerId && (
                                                <div className="absolute z-10 w-full mt-1 bg-background border rounded-md shadow-lg max-h-60 overflow-auto">
                                                    {lawyerResults.map(lawyer => (
                                                        <div
                                                            key={lawyer._id || lawyer.id}
                                                            className="p-2 hover:bg-muted cursor-pointer flex items-center gap-2"
                                                            onClick={() => {
                                                                setFormData({
                                                                    ...formData,
                                                                    associatedLawyerName: lawyer.name,
                                                                    associatedLawyerId: lawyer._id || lawyer.id
                                                                });
                                                                setLawyerResults([]);
                                                            }}
                                                        >
                                                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs">
                                                                {lawyer.name.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-sm">{lawyer.name}</p>
                                                                <p className="text-xs text-muted-foreground">{lawyer.specialization || 'Lawyer'}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        {formData.associatedLawyerId && (
                                            <p className="text-xs text-green-600 flex items-center gap-1">
                                                ✓ Selected: {formData.associatedLawyerName}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>

                <CardFooter className="flex justify-between">
                    {step > 1 ? (
                        <Button variant="outline" onClick={() => setStep(step - 1)}>
                            Back
                        </Button>
                    ) : (
                        <div className="text-sm text-muted-foreground">
                            Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link>
                        </div>
                    )}

                    {step === 1 && (
                        <Button type="submit" form="step1-form">
                            Next Step
                        </Button>
                    )}

                    {step === 2 && (
                        <Button onClick={handleNextStep} disabled={!formData.role}>
                            Next Step
                        </Button>
                    )}

                    {step === 3 && (
                        <Button onClick={async () => {
                            try {
                                const payload = {
                                    name: `${formData.firstName} ${formData.lastName}`,
                                    email: formData.email,
                                    password: formData.password,
                                    role: formData.role,
                                    associatedLawyerId: formData.associatedLawyerId,
                                };
                                const response = await api.post('/auth/register', payload);
                                const { user, token } = response.data;
                                setAuth(user, token);
                                navigate('/dashboard');
                            } catch (error) {
                                console.error('Registration failed:', error);
                                alert('Registration failed: ' + (error.response?.data?.message || error.message));
                            }
                        }}>
                            Complete Registration
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
