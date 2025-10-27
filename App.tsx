import React, { useState, useCallback, useEffect } from 'react';
import { AnalysisResult } from './types';
import { analyzeCrimeForPsychopathy } from './services/geminiService';
import CrimeInputForm from './components/CrimeInputForm';
import AnalysisDisplay from './components/AnalysisDisplay';
import Loader from './components/Loader';
import Header from './components/Header';
import Footer from './components/Footer';
import ApiKeyModal from './components/ApiKeyModal';

const App: React.FC = () => {
    const [crimeDescription, setCrimeDescription] = useState<string>('');
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [apiKey, setApiKey] = useState<string | null>(() => localStorage.getItem('gemini-api-key'));
    const [isApiKeyModalOpen, setApiKeyModalOpen] = useState(false);

    useEffect(() => {
        // Open the modal on first load if no API key is found
        if (!apiKey) {
            setApiKeyModalOpen(true);
        }
    }, []); // Run only once on mount

    const handleAnalyze = useCallback(async () => {
        if (!apiKey) {
            setError('Por favor, configura tu API Key de Gemini para continuar.');
            setApiKeyModalOpen(true);
            return;
        }
        if (!crimeDescription.trim()) {
            setError('Please provide a crime description.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);

        try {
            const result = await analyzeCrimeForPsychopathy(crimeDescription, apiKey);
            setAnalysisResult(result);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Failed to analyze the text. The AI model may be unavailable or an error occurred. Please try again.');
            // If API key is invalid, prompt user to change it
            if (err.message.includes('API key not valid')) {
                setApiKeyModalOpen(true);
            }
        } finally {
            setIsLoading(false);
        }
    }, [crimeDescription, apiKey]);
    
    const handleReset = useCallback(() => {
        setCrimeDescription('');
        setAnalysisResult(null);
        setError(null);
    }, []);

    const handleSaveApiKey = (key: string) => {
        localStorage.setItem('gemini-api-key', key);
        setApiKey(key);
        setApiKeyModalOpen(false);
        // Clear API key related errors
        if (error && (error.includes('API Key') || error.includes('API key'))) {
            setError(null);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-900 font-sans">
            <Header onManageApiKey={() => setApiKeyModalOpen(true)} />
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
            <ApiKeyModal 
                isOpen={isApiKeyModalOpen}
                onClose={() => setApiKeyModalOpen(false)}
                onSave={handleSaveApiKey}
                currentApiKey={apiKey}
            />
        </div>
    );
};

export default App;
