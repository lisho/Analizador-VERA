
import React from 'react';

const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 12.5c-2.5-1.5-2.5-5.5 0-7 .5-.3 1.2-.5 2-.5 .8 0 1.5.2 2 .5 2.5 1.5 2.5 5.5 0 7M19.5 12.5c2.5-1.5 2.5-5.5 0-7-.5-.3-1.2-.5-2-.5-.8 0-1.5.2-2 .5-2.5 1.5-2.5 5.5 0 7M12 15.5c-3-1.5-3-6.5 0-8 .5-.2 1.2-.4 2-.4s1.5.2 2 .4c3 1.5 3 6.5 0 8" />
    </svg>
);

const SettingsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

interface HeaderProps {
    onManageApiKey: () => void;
}

const Header: React.FC<HeaderProps> = ({ onManageApiKey }) => {
    return (
        <header className="bg-gray-800/50 backdrop-blur-sm text-white py-5 shadow-lg border-b border-gray-700 sticky top-0 z-10">
            <div className="container mx-auto flex justify-between items-center px-4">
                <div className="flex items-center gap-4">
                    <BrainIcon />
                    <div>
                        <h1 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
                            Analizador de Rasgos Psicopáticos VERA
                        </h1>
                        <p className="text-sm md:text-base text-gray-400 mt-1">
                            Asistencia IA para la perfilación criminal en delitos violentos
                        </p>
                    </div>
                </div>
                 <button 
                    onClick={onManageApiKey}
                    className="p-2 rounded-full hover:bg-gray-700 transition-colors duration-300"
                    aria-label="Configurar API Key"
                >
                    <SettingsIcon />
                </button>
            </div>
        </header>
    );
};

export default Header;
