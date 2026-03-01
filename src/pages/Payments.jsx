import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Check, CreditCard, Shield } from 'lucide-react';
import api from '../lib/api';

export default function Payments() {
    const [loading, setLoading] = useState(false);

    const plans = [
        {
            name: 'Basic',
            price: 'Free',
            period: '/forever',
            features: ['Basic Case Management', 'Limited Legal Research', 'Public Chat Rooms'],
            recommended: false,
            packageId: 'basic'
        },
        {
            name: 'Pro',
            price: 'Rs. 2,500',
            period: '/month',
            features: ['Advanced Case Management', 'Unlimited Legal Research', 'Private Bar Rooms', 'Priority Support'],
            recommended: true,
            packageId: 'pro'
        },
        {
            name: 'Enterprise',
            price: 'Rs. 10,000',
            period: '/month',
            features: ['Full Firm Management', 'API Access', 'Custom Integrations', 'Dedicated Account Manager'],
            recommended: false,
            packageId: 'enterprise'
        }
    ];

    const handleSubscribe = async (plan) => {
        if (plan.price === 'Free') return;

        try {
            setLoading(true);
            // Simulate API call
            await api.post('/payments/subscribe', {
                package: plan.packageId,
                amount: plan.price.replace(/[^0-9]/g, ''),
                method: 'credit_card'
            });

            alert(`Subscription Successful! You have successfully subscribed to the ${plan.name} plan.`);
        } catch (error) {
            console.error(error);
            alert("Subscription Failed. There was a problem processing your request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Subscription Plans</h1>
                <p className="text-muted-foreground">
                    Upgrade your account to unlock premium features and advanced legal tools.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <Card key={plan.name} className={`flex flex-col relative ${plan.recommended ? 'border-primary shadow-lg scale-105' : ''}`}>
                        {plan.recommended && (
                            <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                                <Badge className="bg-primary text-primary-foreground">Recommended</Badge>
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="text-2xl">{plan.name}</CardTitle>
                            <CardDescription>
                                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                                <span className="text-muted-foreground">{plan.period}</span>
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="space-y-3">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Check className="h-4 w-4 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full"
                                variant={plan.recommended ? 'default' : 'outline'}
                                disabled={loading || plan.price === 'Free'}
                                onClick={() => handleSubscribe(plan)}
                            >
                                {loading ? 'Processing...' : (plan.price === 'Free' ? 'Current Plan' : 'Subscribe Now')}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="mt-12 bg-muted/50 rounded-lg p-8">
                <div className="flex items-center gap-4 mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                    <h2 className="text-xl font-semibold">Secure Payments</h2>
                </div>
                <p className="text-muted-foreground mb-4">
                    All transactions are secured with industry-standard encryption. We verify all legal professionals to ensure a trusted network.
                </p>
                <div className="flex gap-4 text-2xl text-muted-foreground">
                    <CreditCard />
                    {/* Add more payment icons if available in lucide or use text */}
                </div>
            </div>
        </div>
    );
}
