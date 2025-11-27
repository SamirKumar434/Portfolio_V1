import { useEffect, useState } from "react"

export const LoadingScreen = ({ onComplete }) => {
    const [text, setText] = useState("");
    const [progress, setProgress] = useState(0);
    const fullText = "<Hello World/>";
    
    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setText(fullText.substring(0, index));
            // Calculate progress percentage
            const newProgress = (index / fullText.length) * 100;
            setProgress(newProgress);
            
            index++;
            if (index > fullText.length) {
                clearInterval(interval);
                // Ensure progress reaches 100%
                setProgress(100);
                setTimeout(() => {
                    onComplete();
                }, 1000);
            }
        }, 100);
        
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-50 bg-black text-gray-100 flex flex-col items-center justify-center">
            <div className="mb-8 text-4xl font-mono font-bold">
                {text}
                <span className="animate-blink ml-1">|</span>
            </div>
            {/* Progress bar */}
            <div className="w-[200px] h-0.5 bg-gray-800 rounded relative overflow-hidden">
                <div 
                    className="h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                >
                </div>
            </div>
        </div>
    );
};