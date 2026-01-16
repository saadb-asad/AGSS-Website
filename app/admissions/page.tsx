import { Download } from "lucide-react";

export default function AdmissionsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-royal-blue mb-8 text-center">Admissions</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-2xl font-semibold text-royal-blue mb-6">Admission Process</h2>
                    <ol className="list-decimal list-inside space-y-4 text-gray-700">
                        <li className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:border-royal-blue transition-colors">
                            <span className="font-semibold text-royal-blue">Registration:</span> Obtain the admission form from the school office or download it below.
                        </li>
                        <li className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:border-royal-blue transition-colors">
                            <span className="font-semibold text-royal-blue">Submission:</span> Submit the completed form along with required documents before the deadline.
                        </li>
                        <li className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:border-royal-blue transition-colors">
                            <span className="font-semibold text-royal-blue">Entrance Test:</span> Candidates will appear for a written test in English, Mathematics, and Science.
                        </li>
                        <li className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:border-royal-blue transition-colors">
                            <span className="font-semibold text-royal-blue">Interview:</span> Successful candidates and their parents will be called for an interview.
                        </li>
                    </ol>
                </div>

                <div className="bg-white p-8 rounded-xl border-2 border-blue-100 shadow-sm">
                    <h2 className="text-2xl font-semibold text-royal-blue mb-6">Documents Required</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
                        <li>Birth Certificate (Copy)</li>
                        <li>Previous School Leaving Certificate</li>
                        <li>Report Card of the last examination</li>
                        <li>3 Passport size photographs</li>
                        <li>Parent's CNIC (Copy)</li>
                    </ul>

                    <div className="text-center">
                        <button className="inline-flex items-center px-6 py-3 bg-royal-blue text-white font-medium rounded-md hover:bg-lemon-yellow hover:text-royal-blue transition-colors shadow-lg">
                            <Download className="mr-2" size={20} />
                            Download Admission Form
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
