import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend
} from 'recharts';
import { Download, TrendingUp, Scale, Gavel, FileText, AlertCircle } from 'lucide-react';

export default function Analytics() {
    const [casesByStatus, setCasesByStatus] = useState([]);
    const [casesByType, setCasesByType] = useState([]);
    const [submissionsData, setSubmissionsData] = useState([]);
    const [winRateData, setWinRateData] = useState([]);
    const [metrics, setMetrics] = useState({ totalCases: 0, wonCases: 0, activeCases: 0, winRate: 0, lostCases: 0, inProgressCases: 0 });

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await api.get('/analytics');
                const { casesByStatus: status, casesByType: type, submissionsData: submissions, winRateData: winRate, metrics: metricsData } = response.data;

                setCasesByStatus(status || []);
                setCasesByType(type || []);
                setSubmissionsData(submissions || []);
                setWinRateData(winRate || []);
                setMetrics(metricsData || { totalCases: 0, wonCases: 0, activeCases: 0, winRate: 0, lostCases: 0, inProgressCases: 0 });
            } catch (error) {
                console.error('Failed to fetch analytics:', error);
            }
        };

        fetchAnalytics();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
                    <p className="text-muted-foreground">
                        Track your performance, case statistics, and practice insights.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Export Report
                    </Button>
                </div>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.totalCases}</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cases Won</CardTitle>
                        <Gavel className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.wonCases}</div>
                        <p className="text-xs text-muted-foreground">{metrics.winRate}% Win Rate</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">In-Progress Cases</CardTitle>
                        <Scale className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.inProgressCases}</div>
                        <p className="text-xs text-muted-foreground">Currently ongoing</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cases Lost</CardTitle>
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.lostCases}</div>
                        <p className="text-xs text-muted-foreground">Cases closed with loss</p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Cases by Status (Pie Chart) */}
                <Card>
                    <CardHeader>
                        <CardTitle>Case Status Distribution</CardTitle>
                        <CardDescription>Overview of all cases by current status</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={casesByStatus}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {casesByStatus.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Cases by Type (Bar Chart) */}
                <Card>
                    <CardHeader>
                        <CardTitle>Cases by Practice Area</CardTitle>
                        <CardDescription>Distribution of cases across different law types</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={casesByType}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#16a34a" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Case Submissions Over Time (Line Chart) */}
                <Card>
                    <CardHeader>
                        <CardTitle>Case Submissions Trend</CardTitle>
                        <CardDescription>New cases filed over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={submissionsData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="cases" stroke="#2563eb" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Win Rate by Type (Horizontal Bar Chart simulated) */}
                <Card>
                    <CardHeader>
                        <CardTitle>Win Rate by Case Type</CardTitle>
                        <CardDescription>Success percentage in different practice areas</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={winRateData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" domain={[0, 100]} />
                                <YAxis dataKey="type" type="category" width={100} />
                                <Tooltip />
                                <Bar dataKey="rate" fill="#eab308" radius={[0, 4, 4, 0]} name="Win Rate %" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

            </div>

            {/* AI Insights (Premium Feature Teaser) */}
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                        <AlertCircle className="h-5 w-5" /> AI Performance Insights
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <p className="text-sm">
                            <span className="font-semibold">Insight:</span> Your win rate in Criminal cases (75%) is 10% higher than the platform average.
                        </p>
                        <p className="text-sm">
                            <span className="font-semibold">Recommendation:</span> Consider increasing your consultation fee for Criminal Law cases based on your performance metrics.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
