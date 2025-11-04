export default function Loader() {
    return (
        <div className="bg-slate-950 min-h-screen flex items-center justify-center p-4">
            <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(100%); opacity: 0.8; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.7; }
          100% { transform: scale(0.95); opacity: 1; }
        }
        @keyframes rotate-lens {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes blink-rec {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        .scan-line { animation: scan 2s ease-in-out infinite; }
        .pulse-ring { animation: pulse-ring 2s ease-in-out infinite; }
        .rotate-lens { animation: rotate-lens 3s linear infinite; }
        .blink-rec { animation: blink-rec 1.5s ease-in-out infinite; }
      `}</style>

            <div className="text-center">
                {/* Logo and Loader Container */}
                <div className="relative w-40 h-40 mx-auto mb-8">

                    {/* Outer rotating ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-slate-800"></div>
                    <div className="absolute inset-2 rounded-full border-2 border-slate-700/50 pulse-ring"></div>

                    {/* Rotating corner brackets */}
                    <div className="absolute inset-0 rotate-lens">
                        {/* Top Left */}
                        <div className="absolute top-0 left-0 w-6 h-6">
                            <div className="absolute top-0 left-0 w-full h-0.5 bg-blue-500"></div>
                            <div className="absolute top-0 left-0 w-0.5 h-full bg-blue-500"></div>
                        </div>
                        {/* Top Right */}
                        <div className="absolute top-0 right-0 w-6 h-6">
                            <div className="absolute top-0 right-0 w-full h-0.5 bg-blue-500"></div>
                            <div className="absolute top-0 right-0 w-0.5 h-full bg-blue-500"></div>
                        </div>
                        {/* Bottom Left */}
                        <div className="absolute bottom-0 left-0 w-6 h-6">
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"></div>
                            <div className="absolute bottom-0 left-0 w-0.5 h-full bg-blue-500"></div>
                        </div>
                        {/* Bottom Right */}
                        <div className="absolute bottom-0 right-0 w-6 h-6">
                            <div className="absolute bottom-0 right-0 w-full h-0.5 bg-blue-500"></div>
                            <div className="absolute bottom-0 right-0 w-0.5 h-full bg-blue-500"></div>
                        </div>
                    </div>

                    {/* Center Logo - CCTV Letters */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700 shadow-2xl">
                            {/* Logo Text */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-2xl font-bold tracking-tighter text-white leading-none mb-0.5" style={{ letterSpacing: '-0.05em' }}>CCTV</div>
                                    <div className="h-px w-12 bg-blue-500 mx-auto mb-0.5"></div>
                                    <div className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">Security</div>
                                </div>
                            </div>

                            {/* Camera lens overlay effect */}
                            <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-blue-500 blink-rec"></div>

                            {/* Scanning line effect */}
                            <div className="absolute inset-0 overflow-hidden rounded-lg">
                                <div className="scan-line absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
                            </div>
                        </div>
                    </div>

                    {/* Corner markers (static) */}
                    <div className="absolute inset-[-4px]">
                        <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-blue-400/60"></div>
                        <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-blue-400/60"></div>
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-blue-400/60"></div>
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-blue-400/60"></div>
                    </div>
                </div>

                {/* Loading Text */}
                <div className="space-y-3">
                    <h2 className="text-xl font-semibold tracking-tight text-white">Initializing Security System</h2>
                    <p className="text-sm text-slate-400 font-normal">Please wait while we connect to your cameras</p>

                    {/* Progress dots */}
                    <div className="flex items-center justify-center space-x-2 pt-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500" style={{ animation: 'blink-rec 1.4s ease-in-out infinite' }}></div>
                        <div className="w-2 h-2 rounded-full bg-blue-500" style={{ animation: 'blink-rec 1.4s ease-in-out 0.2s infinite' }}></div>
                        <div className="w-2 h-2 rounded-full bg-blue-500" style={{ animation: 'blink-rec 1.4s ease-in-out 0.4s infinite' }}></div>
                    </div>
                </div>

                {/* Status indicator */}
                <div className="mt-8 inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 blink-rec"></div>
                    <span className="text-xs font-medium text-slate-300 tracking-wide">SYSTEM ONLINE</span>
                </div>

            </div>
        </div>
    );
}