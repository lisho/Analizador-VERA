
import React from 'react';

const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 12.5c-2.5-1.5-2.5-5.5 0-7 .5-.3 1.2-.5 2-.5 .8 0 1.5.2 2 .5 2.5 1.5 2.5 5.5 0 7M19.5 12.5c2.5-1.5 2.5-5.5 0-7-.5-.3-1.2-.5-2-.5-.8 0-1.5.2-2 .5-2.5 1.5-2.5 5.5 0 7M12 15.5c-3-1.5-3-6.5 0-8 .5-.2 1.2-.4 2-.4s1.5.2 2 .4c3 1.5 3 6.5 0 8" />
    </svg>
);


const Header: React.FC = () => {
    return (
        <header className="bg-gray-800/50 backdrop-blur-sm text-white text-center py-5 shadow-lg border-b border-gray-700 sticky top-0 z-10">
            <div className="container mx-auto flex justify-center items-center gap-4">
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
        </header>
    );
};

export default Header;
