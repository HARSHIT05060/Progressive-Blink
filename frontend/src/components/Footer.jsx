export default function Footer() {
    return (
        <footer className="bg-black text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Office Sections */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
                    {/* New York Office */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">New York Office</h3>
                        <p className="text-sm">555-1296</p>
                        <p className="text-sm mb-2">info@secury.com</p>
                        <p className="text-sm">123 Main Street, Suite 200</p>
                        <p className="text-sm">Anytown State, StateName</p>
                    </div>

                    {/* Paris Office */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Paris Office</h3>
                        <p className="text-sm">+33 1 23 45 9966</p>
                        <p className="text-sm mb-2">info@securyparis.com</p>
                        <p className="text-sm">123 Rue de la Paix, 75002 Paris, France</p>
                    </div>

                    {/* Berlin Office */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Berlin Office</h3>
                        <p className="text-sm">+49 30 12343693</p>
                        <p className="text-sm mb-2">info@securyberlin.com</p>
                        <p className="text-sm">Mauerstrasse 45, 10117 Berlin, Germany</p>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-800 mt-12 pt-6 text-center">
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} SECURY – NEW YORK
                    </p>
                </div>
            </div>
        </footer>
    );
}
