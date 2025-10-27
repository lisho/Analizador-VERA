import React, { useState, useRef } from 'react';
import type { AnalysisResult } from '../types';
import TraitCard from './TraitCard';

// Extend the Window interface to include the PDF generation libraries
declare global {
    interface Window {
        jspdf: any;
        html2canvas: any;
    }
}

interface InfoSectionProps {
    title: string;
    children: React.ReactNode;
}

const InfoSection: React.FC<InfoSectionProps> = ({ title, children }) => (
    <section className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
        <h2 className="text-2xl font-bold text-blue-400 mb-4">{title}</h2>
        <div className="space-y-4">
            {children}
        </div>
    </section>
);

const AnalysisDisplay: React.FC<{ result: AnalysisResult }> = ({ result }) => {
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
    const [pdfStatus, setPdfStatus] = useState<string | null>(null);
    const analysisContentRef = useRef<HTMLDivElement>(null);
    const statusTimeoutRef = useRef<number | null>(null);

    const handleDownloadPdf = () => {
        const input = analysisContentRef.current;
        if (!input || !window.jspdf || !window.html2canvas) {
            console.error("PDF generation library not loaded or element not found.");
            return;
        }

        if (statusTimeoutRef.current) {
            clearTimeout(statusTimeoutRef.current);
        }

        setIsGeneratingPdf(true);
        setPdfStatus('Generando PDF...');

        window.html2canvas(input, {
            backgroundColor: '#111827', // Match bg-gray-900 for consistency
            scale: 2, // Increase resolution for better quality
            useCORS: true,
            onclone: (documentClone: Document) => {
                const titleElement = documentClone.getElementById('pdf-report-title');
                if (titleElement) {
                    const titleContainer = titleElement.parentElement as HTMLElement;
                    const subtitleElement = titleElement.nextElementSibling as HTMLElement;

                    if (titleContainer) {
                        Object.assign(titleContainer.style, {
                            backgroundColor: '#1E3A8A',
                            padding: '24px',
                            borderBottom: 'none',
                            borderRadius: '8px',
                            marginBottom: '40px'
                        });
                    }
                    
                    titleElement.className = '';
                    Object.assign(titleElement.style, {
                        color: '#FFFFFF',
                        fontSize: '2.25rem',
                        fontWeight: 'bold',
                        background: 'none',
                    });

                    if (subtitleElement && subtitleElement.tagName === 'P') {
                        subtitleElement.className = '';
                         Object.assign(subtitleElement.style, {
                            color: '#E5E7EB',
                            marginTop: '8px',
                            fontSize: '1.125rem'
                        });
                    }
                }
            },
        }).then((canvas: HTMLCanvasElement) => {
            const imgData = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf;
            
            const pdfWidth = 210;
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            const pdf = new jsPDF({
                orientation: 'p',
                unit: 'mm',
                format: [pdfWidth, pdfHeight]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            
            const slugify = (text: string = ''): string => text
              .toString()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .toLowerCase()
              .trim()
              .replace(/\s+/g, '-')
              .replace(/[^\w-]+/g, '')
              .replace(/--+/g, '-');
            
            const fileName = result.caseTitle ? `analisis_vera_${slugify(result.caseTitle)}.pdf` : 'analisis_vera.pdf';
            
            pdf.save(fileName);
            setPdfStatus('PDF Descargado');
        }).catch((error: any) => {
            console.error('Error generating PDF:', error);
            setPdfStatus('Error al generar PDF');
        }).finally(() => {
            setIsGeneratingPdf(false);
            statusTimeoutRef.current = window.setTimeout(() => {
                setPdfStatus(null);
            }, 4000);
        });
    };
    
    return (
        <div className="mt-8 animate-fade-in">
            <div className="flex justify-end items-center gap-4 mb-6">
                 {pdfStatus && (
                     <p className={`transition-opacity duration-300 text-sm font-medium ${
                        pdfStatus.startsWith('Error') ? 'text-red-400' :
                        pdfStatus === 'Generando PDF...' ? 'text-blue-300' :
                        'text-green-400'
                     }`}>
                        {pdfStatus}
                     </p>
                )}
                <button
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
                    aria-label="Descargar análisis como PDF"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    {isGeneratingPdf ? 'Generando...' : 'Descargar PDF'}
                </button>
            </div>
            
            <div ref={analysisContentRef}>
                <div className="p-4 md:p-6 bg-gray-900 rounded-lg">
                    {result.caseTitle && (
                        <div className="mb-10 text-center pb-6 border-b border-gray-700">
                            <h1 id="pdf-report-title" className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-200">
                                {result.caseTitle}
                            </h1>
                            <p className="text-gray-400 mt-2 text-lg">Informe de Análisis V.E.R.A.</p>
                        </div>
                    )}
                    <div className="space-y-8">
                        {result.victimAnalysis && (
                            <InfoSection title="Análisis de la Víctima (V)">
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Resumen de la Víctima</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.victimAnalysis.summary}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Razonamiento de la Selección</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.victimAnalysis.victimSelectionReasoning}</p>
                                </div>
                            </InfoSection>
                        )}

                        {result.crimeSceneAnalysis && (
                             <InfoSection title="Análisis de la Escena del Crimen (E)">
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Resumen de la Escena</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.crimeSceneAnalysis.summary}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Importancia del Lugar</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.crimeSceneAnalysis.locationSignificance}</p>
                                </div>
                            </InfoSection>
                        )}
                        
                        {result.reconstructionAnalysis && (
                             <InfoSection title="Reconstrucción del Hecho (R)">
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Modus Operandi</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.reconstructionAnalysis.modusOperandi}</p>
                                </div>
                                 <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Comportamiento Ritualista</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.reconstructionAnalysis.ritualisticBehavior}</p>
                                </div>
                                 <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Escenificación</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.reconstructionAnalysis.staging}</p>
                                </div>
                                 <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Firma / Sello Personal</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.reconstructionAnalysis.signatureBehavior}</p>
                                </div>
                            </InfoSection>
                        )}

                        {result.offenderProfile && (
                             <InfoSection title="Perfil del Autor (A)">
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Perfil Psicológico</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.offenderProfile.psychologicalProfile}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-teal-300 text-lg">Perfil Físico y Demográfico</h3>
                                    <p className="text-gray-300 mt-1 whitespace-pre-wrap">{result.offenderProfile.physicalAndDemographicProfile}</p>
                                </div>
                            </InfoSection>
                        )}

                        {result.psychopathyTraits && result.psychopathyTraits.length > 0 && (
                            <InfoSection title="Evaluación de Rasgos Psicopáticos">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {result.psychopathyTraits.map((trait, index) => (
                                        <TraitCard key={index} trait={trait} />
                                    ))}
                                </div>
                            </InfoSection>
                        )}

                        {result.operationalSuggestions && result.operationalSuggestions.length > 0 && (
                            <InfoSection title="Sugerencias Operativas para la Investigación">
                                <ul className="list-disc list-inside space-y-2 text-gray-300">
                                    {result.operationalSuggestions.map((suggestion, index) => (
                                        <li key={index}>{suggestion}</li>
                                    ))}
                                </ul>
                            </InfoSection>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalysisDisplay;