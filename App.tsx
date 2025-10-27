import React, { useState, useCallback } from 'react';
import { AnalysisResult } from './types';
import { analyzeCrimeForPsychopathy } from './services/geminiService';
import CrimeInputForm from './components/CrimeInputForm';
import AnalysisDisplay from './components/AnalysisDisplay';
import Loader from './components/Loader';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [crimeDescription, setCrimeDescription] = useState<string>('');
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = useCallback(async () => {
        if (!crimeDescription.trim()) {
            setError('Please provide a crime description.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);

        try {
            const result = await analyzeCrimeForPsychopathy(crimeDescription);
            setAnalysisResult(result);
        } catch (err) {
            console.error(err);
            setError('Failed to analyze the text. The AI model may be unavailable or an error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [crimeDescription]);
    
    const handleReset = useCallback(() => {
        setCrimeDescription('');
        setAnalysisResult(null);
        setError(null);
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-gray-900 font-sans">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
                <div className="w-full max-w-4xl bg-gray-800 shadow-2xl rounded-lg p-6 md:p-8">
                    <CrimeInputForm
                        crimeDescription={crimeDescription}
                        setCrimeDescription={setCrimeDescription}
                        onAnalyze={handleAnalyze}
                        isLoading={isLoading}
                        onReset={handleReset}
                        showReset={!!(crimeDescription || analysisResult || error)}
                    />
                    {error && (
                        <div className="mt-6 p-4 bg-red-900 border border-red-700 text-red-200 rounded-md">
                            <p className="font-bold">Error</p>
                            <p>{error}</p>
                        </div>
                    )}
                    {isLoading && <Loader />}
                    {analysisResult && !isLoading && (
                        <AnalysisDisplay result={analysisResult} />
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;