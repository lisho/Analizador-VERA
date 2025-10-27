
import React from 'react';
import type { Trait } from '../types';

interface TraitCardProps {
    trait: Trait;
}

const getScoreStyling = (score: number): string => {
    if (score >= 8) { // High Risk -> Red
        return 'bg-red-700 border-red-500 text-white';
    }
    if (score >= 4) { // Medium Risk -> Yellow
        return 'bg-yellow-600 border-yellow-400 text-white';
    }
    // Low Risk -> Green
    return 'bg-green-700 border-green-500 text-white';
};

const TraitCard: React.FC<TraitCardProps> = ({ trait }) => {
    const scoreStylingClasses = getScoreStyling(trait.score);

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-5 flex flex-col h-full hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-100 pr-2">{trait.trait}</h3>
                <div className={`flex-shrink-0 font-extrabold text-2xl w-14 h-14 rounded-full flex items-center justify-center border-2 shadow-lg ${scoreStylingClasses}`}>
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
