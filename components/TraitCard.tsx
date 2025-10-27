
import React from 'react';
import type { Trait } from '../types';

interface TraitCardProps {
    trait: Trait;
}

const getScoreColor = (score: number): string => {
    if (score >= 8) return 'bg-red-800 border-red-600';
    if (score >= 6) return 'bg-orange-800 border-orange-600';
    if (score >= 4) return 'bg-yellow-800 border-yellow-600';
    return 'bg-gray-700 border-gray-600';
};

const TraitCard: React.FC<TraitCardProps> = ({ trait }) => {
    const scoreColorClasses = getScoreColor(trait.score);

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-5 flex flex-col h-full hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-100 pr-2">{trait.trait}</h3>
                <div className={`flex-shrink-0 text-white font-extrabold text-xl w-12 h-12 rounded-full flex items-center justify-center ${scoreColorClasses}`}>
                    {trait.score}
                </div>
            </div>

            <div className="flex-grow space-y-4 text-sm">
                <div>
                    <h4 className="font-semibold text-blue-400">Evidencia</h4>
                    <p className="text-gray-300 italic bg-gray-900/50 p-2 rounded-md mt-1">"{trait.evidence}"</p>
                </div>
                <div>
                    <h4 className="font-semibold text-blue-400">Justificación</h4>
                    <p className="text-gray-400 leading-normal mt-1">{trait.rationale}</p>
                </div>
            </div>
        </div>
    );
};

export default TraitCard;
