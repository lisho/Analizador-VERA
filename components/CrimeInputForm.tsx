import React from 'react';

interface CrimeInputFormProps {
    crimeDescription: string;
    setCrimeDescription: (value: string) => void;
    onAnalyze: () => void;
    isLoading: boolean;
    onReset: () => void;
    showReset: boolean;
}

const CrimeInputForm: React.FC<CrimeInputFormProps> = ({ crimeDescription, setCrimeDescription, onAnalyze, isLoading, onReset, showReset }) => {
    return (
        <div className="flex flex-col gap-4">
            <label htmlFor="crime-description" className="text-lg font-semibold text-gray-300">
                Descripción del Caso
            </label>
            <textarea
                id="crime-description"
                value={crimeDescription}
                onChange={(e) => setCrimeDescription(e.target.value)}
                placeholder="Introduzca aquí los detalles del caso: modus operandi, victimología, estado de la escena del crimen, etc."
                className="w-full h-64 p-4 bg-gray-900 text-gray-300 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow duration-300 resize-y"
                disabled={isLoading}
            />
            <div className="flex flex-col md:flex-row justify-end items-center gap-4 mt-2">
                 {showReset && (
                    <button
                        onClick={onReset}
                        disabled={isLoading}
                        className="w-full md:w-auto px-8 py-3 bg-gray-600 text-white font-bold rounded-md hover:bg-gray-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 order-2 md:order-1"
                    >
                        Limpiar
                    </button>
                )}
                <button
                    onClick={onAnalyze}
                    disabled={isLoading || !crimeDescription.trim()}
                    className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 order-1 md:order-2"
                >
                    {isLoading ? 'Analizando...' : 'Analizar con Método VERA'}
                </button>
            </div>
        </div>
    );
};

export default CrimeInputForm;