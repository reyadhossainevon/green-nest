import React from 'react';
import Facebook from '../../assets/facebook.png';
import Instagram from '../../assets/instagram.png';
import Pinterest from '../../assets/pinterest.png';

const Footer = () => {
    return (
        <div className='mt-8'>
            <footer class="bg-[#07583a] text-white py-12 px-6 md:px-16 border-t border-gray-800">
                <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

                    <div class="space-y-4">
                        <h2 class="text-2xl font-bold font-serif">GreenNest</h2>
                        <p class="text-gray-400 max-w-sm leading-relaxed">
                            Your one-stop sanctuary for exquisite indoor plants and expert botanical care.
                            We believe every home deserves a touch of nature's magic.
                        </p>
                    </div>

                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold">Quick Links</h3>
                        <ul class="space-y-3 text-gray-400">
                            <div class="flex items-center gap-2">
                                <img className='h-8 w-8' src={Instagram} alt="Instagram" />
                                <li><a href="#" class="hover:text-[#10B981] transition-colors">Instagram</a></li>
                            </div>
                            <div class="flex items-center gap-2">
                                <img className='h-8 w-8' src={Facebook} alt="Facebook" />
                                <li><a href="#" class="hover:text-[#10B981] transition-colors">Facebook</a></li>
                            </div>
                            <div class="flex items-center gap-2">
                                <img className='h-8 w-8' src={Pinterest} alt="Pinterest" />
                                <li><a href="#" class="hover:text-[#10B981] transition-colors">Pinterest</a></li>
                            </div>
                        </ul>
                    </div>

                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold">Join Our Newsletter</h3>
                        <p class="text-gray-400">Get weekly tips and exclusive collection updates.</p>
                        <form class="flex flex-col sm:flex-row gap-2 pt-2">
                            <input
                                type="email"
                                placeholder="email@example.com"
                                class="bg-[#001F13] border border-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:border-[#10B981] flex-grow"
                            />
                            <button
                                type="submit"
                                class="bg-[#059669] hover:bg-[#10B981] text-white font-medium px-6 py-2 rounded-md transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>

                <div class="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center">
                    <p class="text-white text-sm">
                        “© 2025 GreenNest. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Footer;