import React from 'react';
import type { AnalysisResult } from '../types';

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
    return (
        <div className="mt-8 space-y-8 animate-fade-in">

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
    );
};

export default AnalysisDisplay;