import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select } from './ui/select';
import { Upload, FileText, X, ScanLine, Check } from 'lucide-react';

export default function DocumentUploadModal({ isOpen, onClose, caseId }) {
    const [file, setFile] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [selectedCase, setSelectedCase] = useState(caseId || '');

    // Mock cases for dropdown
    const cases = [
        { id: '2024-001', title: 'State vs. Ali Ahmed' },
        { id: '2024-002', title: 'Property Dispute: Plot 45-B' },
        { id: '2023-089', title: 'Corporate Merger: Tech Solutions' },
        { id: '2024-003', title: 'Custody Case: Zara vs. Ahmed' },
    ];

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleScan = () => {
        setIsScanning(true);
        // Simulate scanning process
        setTimeout(() => {
            setIsScanning(false);
            setFile({ name: 'scanned_document_001.pdf', size: 1024 * 1024 }); // Mock scanned file
        }, 2000);
    };

    const handleUpload = () => {
        // Simulate upload
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            setUploadProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    onClose();
                    setFile(null);
                    setUploadProgress(0);
                    if (!caseId) setSelectedCase('');
                }, 500);
            }
        }, 200);
    };

    const activeCaseId = caseId || selectedCase;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Upload Document</DialogTitle>
                    <DialogDescription>
                        Upload a file or scan a document for {activeCaseId ? `Case #${activeCaseId}` : 'a case'}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    {/* Case Selection Dropdown (only if no caseId provided) */}
                    {!caseId && (
                        <div className="space-y-2">
                            <Label>Select Case</Label>
                            <Select
                                value={selectedCase}
                                onChange={(e) => setSelectedCase(e.target.value)}
                            >
                                <option value="" disabled>Select a case...</option>
                                {cases.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.id} - {c.title}
                                    </option>
                                ))}
                            </Select>
                        </div>
                    )}

                    {!file ? (
                        <div className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-10 transition-colors ${!activeCaseId ? 'opacity-50 cursor-not-allowed' : 'hover:bg-muted/50 cursor-pointer'}`}
                            onClick={() => activeCaseId && document.getElementById('file-upload').click()}>
                            <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                            <p className="text-sm text-muted-foreground text-center">
                                Drag and drop your file here, or click to browse
                            </p>
                            <Input
                                id="file-upload"
                                type="file"
                                className="hidden"
                                onChange={handleFileChange}
                                accept=".pdf,.jpg,.png,.doc,.docx"
                                disabled={!activeCaseId}
                            />
                            <div className="mt-4 flex items-center gap-2 w-full">
                                <div className="h-px bg-border flex-1" />
                                <span className="text-xs text-muted-foreground">OR</span>
                                <div className="h-px bg-border flex-1" />
                            </div>
                            <Button variant="outline" className="mt-4 w-full" onClick={(e) => { e.stopPropagation(); handleScan(); }} disabled={!activeCaseId}>
                                <ScanLine className="mr-2 h-4 w-4" /> Scan Document
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/20">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 bg-primary/10 rounded flex items-center justify-center text-primary">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>

                            {isScanning && (
                                <div className="space-y-2">
                                    <p className="text-xs text-muted-foreground text-center animate-pulse">Scanning document...</p>
                                    <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
                                        <div className="h-full bg-primary animate-progress" style={{ width: '100%' }} />
                                    </div>
                                </div>
                            )}

                            {uploadProgress > 0 && (
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span>Uploading...</span>
                                        <span>{uploadProgress}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary transition-all duration-200"
                                            style={{ width: `${uploadProgress}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={!file || isScanning || uploadProgress > 0 || !activeCaseId}>
                        {uploadProgress === 100 ? (
                            <>
                                <Check className="mr-2 h-4 w-4" /> Uploaded
                            </>
                        ) : (
                            'Upload'
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
