import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import {
    ArrowLeft,
    Download,
    Share2,
    Bookmark,
    Printer,
    Scale,
    Calendar,
    FileText
} from 'lucide-react';

export default function CaseLawDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Mock Data (In real app, fetch by ID/Citation)
    const judgment = {
        id: id,
        title: 'PLD 2023 Supreme Court 1',
        court: 'Supreme Court of Pakistan',
        date: 'January 15, 2023',
        judges: ['Justice Umar Ata Bandial, CJ', 'Justice Ijaz ul Ahsan', 'Justice Munib Akhtar'],
        topic: 'Constitutional Law',
        citations: ['PLD 2023 SC 1', '2023 SCMR 45'],
        summary: 'Interpretation of Article 63-A of the Constitution regarding defection of parliamentarians. The court held that votes cast contrary to party policy shall not be counted.',
        content: `
      <p class="mb-4"><strong>JUDGMENT</strong></p>
      <p class="mb-4"><strong>UMAR ATA BANDIAL, CJ.</strong>— This Constitution Petition under Article 184(3) of the Constitution of the Islamic Republic of Pakistan, 1973 ("Constitution") seeks an interpretation of Article 63-A of the Constitution...</p>
      <p class="mb-4">2. The core question before this Court is whether a vote cast by a member of the Parliamentary Party contrary to the directions issued by the said Parliamentary Party is to be counted or not...</p>
      <p class="mb-4">3. We have heard the learned Attorney General for Pakistan and the learned counsel for the parties at length...</p>
      <p class="mb-4">4. Article 63-A was inserted in the Constitution to ensure party discipline and to purify the democratic process from the menace of horse-trading...</p>
      <p class="mb-4">5. ... (Mock Full Text) ...</p>
      <p class="mb-4"><strong>ORDER</strong></p>
      <p class="mb-4">For the reasons to be recorded later, we hold that the vote of any member (including a deemed member) of a Parliamentary Party in a House that is cast contrary to any direction issued by the Parliamentary Party to which he belongs, is not to be counted...</p>
    `
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            {/* Header / Navigation */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => navigate('/research')}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-bold tracking-tight">{judgment.title}</h1>
                        <Badge variant="outline">{judgment.citations[0]}</Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mt-1">
                        {judgment.court} • {judgment.date}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="icon" title="Print">
                        <Printer className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" title="Download PDF">
                        <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" title="Bookmark">
                        <Bookmark className="h-4 w-4" />
                    </Button>
                    <Button variant="default" size="icon" title="Share">
                        <Share2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content - Judgment Text */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardContent className="p-8 font-serif text-lg leading-relaxed text-justify">
                            <div dangerouslySetInnerHTML={{ __html: judgment.content }} />
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar - Metadata */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Case Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Court</span>
                                <div className="flex items-center gap-2">
                                    <Scale className="h-4 w-4 text-primary" />
                                    <span className="font-medium">{judgment.court}</span>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Date</span>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span className="font-medium">{judgment.date}</span>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Topic</span>
                                <Badge variant="secondary">{judgment.topic}</Badge>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Judges</span>
                                <ul className="list-disc list-inside text-sm font-medium space-y-1">
                                    {judgment.judges.map((judge, i) => (
                                        <li key={i}>{judge}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <span className="text-sm text-muted-foreground block mb-1">Equivalent Citations</span>
                                <div className="flex flex-wrap gap-2">
                                    {judgment.citations.map((cit, i) => (
                                        <Badge key={i} variant="outline" className="font-mono text-xs">
                                            {cit}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="p-4">
                            <h3 className="font-semibold mb-2 flex items-center gap-2">
                                <FileText className="h-4 w-4" /> AI Summary
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {judgment.summary}
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
