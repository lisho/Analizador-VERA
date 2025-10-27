
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full bg-gray-900 text-center p-6 mt-8 border-t border-gray-700">
            <div className="container mx-auto max-w-4xl">
                <p className="text-xs text-gray-500">
                    <span className="font-bold">DESCARGO DE RESPONSABILIDAD:</span> Esta es una herramienta de asistencia experimental. Los resultados generados por la IA están destinados a apoyar la investigación y el análisis criminológico, no a reemplazar el juicio profesional. Toda la información debe ser verificada y evaluada por expertos cualificados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
