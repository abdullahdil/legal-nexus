import { useState } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Check, ChevronRight, ChevronLeft, Upload, UserPlus } from 'lucide-react';

export default function NewCase() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        caseTitle: '',
        caseType: 'Criminal',
        filingDate: new Date().toISOString().split('T')[0],
        courtName: '',
        city: 'Lahore',
        judgeName: '',
        clientName: '',
        clientContact: '',
        clientCnic: '',
        opponentName: '',
        opponentLawyer: '',
        associatedLawyers: '',
        clerks: ''
    });

    const totalSteps = 5;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => {
        if (step < totalSteps) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                title: formData.caseTitle,
                caseNumber: `CASE-${Date.now().toString().slice(-6)}`, // Generate a simple case number
                court: formData.courtName,
                description: `Type: ${formData.caseType}, Client: ${formData.clientName}, Opponent: ${formData.opponentName}`,
                status: 'active',
                clientDetails: JSON.stringify({
                    name: formData.clientName,
                    contact: formData.clientContact,
                    cnic: formData.clientCnic
                }),
                opponentDetails: JSON.stringify({
                    name: formData.opponentName,
                    lawyer: formData.opponentLawyer
                }),
                nextHearingDate: new Date() // Defaulting to today if not provided, or handle appropriately
            };

            await api.post('/cases', payload);
            navigate('/cases');
        } catch (error) {
            console.error('Failed to create case:', error);
            alert('Failed to create case');
        }
    };

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center mb-8">
            {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center">
                    <div className={`
            flex items-center justify-center w-8 h-8 rounded-full border-2 font-semibold text-sm
            ${step === i ? 'border-primary bg-primary text-primary-foreground' :
                            step > i ? 'border-primary bg-primary text-primary-foreground' :
                                'border-muted-foreground text-muted-foreground'}
          `}>
                        {step > i ? <Check className="h-4 w-4" /> : i}
                    </div>
                    {i < totalSteps && (
                        <div className={`w-12 h-1 ${step > i ? 'bg-primary' : 'bg-muted'}`} />
                    )}
                </div>
            ))}
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Create New Case</h1>
                <p className="text-muted-foreground">
                    Enter case details to open a new file.
                </p>
            </div>

            {renderStepIndicator()}

            <Card>
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>
                            {step === 1 && "Step 1: Basic Information"}
                            {step === 2 && "Step 2: Court Details"}
                            {step === 3 && "Step 3: Parties Information"}
                            {step === 4 && "Step 4: Team & Associates"}
                            {step === 5 && "Step 5: Initial Documents"}
                        </CardTitle>
                        <CardDescription>
                            {step === 1 && "Provide the core details of the case."}
                            {step === 2 && "Specify where the case is being filed."}
                            {step === 3 && "Details about your client and the opponent."}
                            {step === 4 && "Assign lawyers and clerks to this case."}
                            {step === 5 && "Upload petition or initial documents (Optional)."}
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        {step === 1 && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="caseTitle">Case Title</Label>
                                    <Input
                                        id="caseTitle"
                                        name="caseTitle"
                                        placeholder="e.g., State vs. Ahmed Khan"
                                        value={formData.caseTitle}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="caseType">Case Type</Label>
                                        <select
                                            id="caseType"
                                            name="caseType"
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                            value={formData.caseType}
                                            onChange={handleInputChange}
                                        >
                                            <option value="Criminal">Criminal</option>
                                            <option value="Civil">Civil</option>
                                            <option value="Family">Family</option>
                                            <option value="Corporate">Corporate</option>
                                            <option value="Tax">Tax</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="filingDate">Filing Date</Label>
                                        <Input
                                            id="filingDate"
                                            name="filingDate"
                                            type="date"
                                            value={formData.filingDate}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="courtName">Court Name</Label>
                                    <select
                                        id="courtName"
                                        name="courtName"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        value={formData.courtName}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">Select Court...</option>
                                        <option value="Supreme Court">Supreme Court of Pakistan</option>
                                        <option value="Lahore High Court">Lahore High Court</option>
                                        <option value="Islamabad High Court">Islamabad High Court</option>
                                        <option value="District Court">District Court</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input
                                            id="city"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="judgeName">Judge Name (Optional)</Label>
                                        <Input
                                            id="judgeName"
                                            name="judgeName"
                                            placeholder="e.g., Justice Malik"
                                            value={formData.judgeName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <div className="space-y-4">
                                    <h3 className="font-medium border-b pb-2">Client Details</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="clientName">Full Name</Label>
                                            <Input
                                                id="clientName"
                                                name="clientName"
                                                value={formData.clientName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="clientContact">Contact Number</Label>
                                            <Input
                                                id="clientContact"
                                                name="clientContact"
                                                placeholder="+92..."
                                                value={formData.clientContact}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="space-y-2 col-span-2">
                                            <Label htmlFor="clientCnic">CNIC</Label>
                                            <Input
                                                id="clientCnic"
                                                name="clientCnic"
                                                placeholder="XXXXX-XXXXXXX-X"
                                                value={formData.clientCnic}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <h3 className="font-medium border-b pb-2 pt-2">Opponent Details</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="opponentName">Opponent Name</Label>
                                            <Input
                                                id="opponentName"
                                                name="opponentName"
                                                value={formData.opponentName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="opponentLawyer">Opponent Lawyer (If known)</Label>
                                            <Input
                                                id="opponentLawyer"
                                                name="opponentLawyer"
                                                value={formData.opponentLawyer}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {step === 4 && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="associatedLawyers">Associated Lawyers</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="associatedLawyers"
                                            name="associatedLawyers"
                                            placeholder="Search by name or Bar ID..."
                                            value={formData.associatedLawyers}
                                            onChange={handleInputChange}
                                        />
                                        <Button type="button" variant="outline" size="icon">
                                            <UserPlus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <p className="text-xs text-muted-foreground">Add colleagues who can view and edit this case.</p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="clerks">Assign Law Clerks</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="clerks"
                                            name="clerks"
                                            placeholder="Search clerks..."
                                            value={formData.clerks}
                                            onChange={handleInputChange}
                                        />
                                        <Button type="button" variant="outline" size="icon">
                                            <UserPlus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 5 && (
                            <div className="space-y-6 text-center py-8 border-2 border-dashed rounded-lg">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <Upload className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-semibold text-lg">Upload Initial Documents</h3>
                                    <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                                        Drag and drop your petition, vakalatnama, or other initial documents here.
                                    </p>
                                    <Button type="button" variant="outline" className="mt-4">
                                        Select Files
                                    </Button>
                                </div>
                                <div className="text-xs text-muted-foreground mt-4">
                                    Supported formats: PDF, JPG, PNG (Max 50MB)
                                </div>
                            </div>
                        )}

                    </CardContent>

                    <CardFooter className="flex justify-between">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={prevStep}
                            disabled={step === 1}
                        >
                            <ChevronLeft className="mr-2 h-4 w-4" /> Back
                        </Button>

                        {step < totalSteps ? (
                            <Button type="button" onClick={nextStep}>
                                Next <ChevronRight className="ml-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <Button type="submit">
                                Create Case
                            </Button>
                        )}
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
