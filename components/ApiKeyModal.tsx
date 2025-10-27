import React, { useState } from 'react';

interface ApiKeyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (apiKey: string) => void;
    currentApiKey: string | null;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave, currentApiKey }) => {
    const [apiKeyInput, setApiKeyInput] = useState('');

    if (!isOpen) {
        return null;
    }

    const handleSave = () => {
        if (apiKeyInput.trim()) {
            onSave(apiKeyInput.trim());
            setApiKeyInput(''); // Clear input after saving
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
            <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-md mx-4">
                <h2 className="text-2xl font-bold text-white mb-4">Configurar API Key de Gemini</h2>
                <p className="text-gray-400 mb-6">
                    Para usar la aplicación, necesitas una API Key de Google AI Studio. La clave se guardará de forma segura en el almacenamiento local de tu navegador.
                </p>
                
                {currentApiKey && (
                    <div className="mb-4 p-3 bg-gray-900 rounded-md border border-gray-700">
                        <p className="text-sm text-gray-500">API Key actual:</p>
                        <p className="text-green-400 font-mono break-all">{`••••••••${currentApiKey.slice(-4)}`}</p>
                    </div>
                )}
                
                <div className="flex flex-col gap-2">
                    <label htmlFor="api-key-input" className="text-gray-300 font-semibold">
                        {currentApiKey ? 'Introduce una nueva clave para actualizarla' : 'Introduce tu API Key'}
                    </label>
                    <input
                        id="api-key-input"
                        type="password"
                        value={apiKeyInput}
                        onChange={(e) => setApiKeyInput(e.target.value)}
                        placeholder="AIzaSy..."
                        className="w-full p-3 bg-gray-900 text-gray-300 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow duration-300"
                    />
                </div>
                
                <a 
                  href="https://aistudio.google.com/app/apikey" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:text-blue-300 hover:underline mt-3 inline-block"
                >
                    Obtener una API Key aquí
                </a>

                <div className="mt-8 flex justify-end gap-4">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-600 text-white font-bold rounded-md hover:bg-gray-700 transition-all duration-300"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!apiKeyInput.trim()}
                        className="px-6 py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        Guardar Clave
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ApiKeyModal;
