import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-royal-blue mb-8 text-center">Contact Us</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-2xl font-semibold mb-6 text-royal-blue">Get in Touch</h2>
                    <p className="text-gray-600 mb-8">
                        Have questions? We are here to help. Reach out to us via phone, email, or visit our campus.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h3 className="font-medium text-lg text-gray-900">Address</h3>
                                <p className="text-gray-500 mt-1">123 Education Lane, Model Town<br />City, Country</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                                <Phone size={20} />
                            </div>
                            <div>
                                <h3 className="font-medium text-lg text-gray-900">Phone</h3>
                                <p className="text-gray-500 mt-1">+92 123 4567890</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h3 className="font-medium text-lg text-gray-900">Email</h3>
                                <p className="text-gray-500 mt-1">info@azamgirls.edu.pk</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Send us a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" placeholder="Your Name" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" placeholder="your@email.com" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <input type="text" id="subject" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" placeholder="Inquiry about..." />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" placeholder="Your message here..."></textarea>
                        </div>

                        <button type="button" className="w-full inline-flex items-center justify-center px-6 py-3 bg-royal-blue text-white font-medium rounded-md hover:bg-lemon-yellow hover:text-royal-blue transition-colors shadow-lg">
                            <Send className="mr-2" size={18} />
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
