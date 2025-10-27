
import React from 'react';

const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center my-10">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-lg text-gray-400">El modelo IA está analizando el caso...</p>
            <p className="text-sm text-gray-500">Este proceso puede tardar unos segundos.</p>
        </div>
    );
};

export default Loader;
