export default function AcademicsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-royal-blue mb-8 text-center">Academics</h1>

            <div className="space-y-12">
                <section>
                    <h2 className="text-3xl font-bold text-royal-blue mb-6">Curriculum</h2>
                    <div className="bg-white rounded-lg shadow-sm border-2 border-gray-100 p-6">
                        <p className="text-gray-700 text-lg leading-relaxed">
                            We follow the curriculum prescribed by the Federal Board of Intermediate and Secondary Education (FBISE)
                            and the local secondary board. Our curriculum is designed to provide a balanced education, blending
                            core academic subjects with co-curricular activities.
                        </p>
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-xl font-bold text-royal-blue mb-4">Middle Section (Grade 6-8)</h3>
                        <ul className="space-y-2 text-gray-700">
                            {["English Literature & Language", "Mathematics", "General Science", "Social Studies / History / Geography", "Urdu", "Islamiyat", "Computer Science"].map((item, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-xl font-bold text-royal-blue mb-4">Secondary Section (Grade 9-10)</h3>
                        <p className="text-gray-600 mb-4 text-sm font-medium">Students can choose between Science and Computer Science groups.</p>
                        <ul className="space-y-2 text-gray-700">
                            {["Physics", "Chemistry", "Biology / Computer Science", "Mathematics", "English", "Urdu", "Pakistan Studies", "Islamiyat"].map((item, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className="text-3xl font-bold text-royal-blue mb-6">Co-Curricular Activities</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-lemon-yellow text-center group hover:-translate-y-1 transition-transform">
                            <h3 className="font-bold text-xl mb-2 text-royal-blue">Sports</h3>
                            <p className="text-gray-600">Annual sports gala, inter-house competitions.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-lemon-yellow text-center group hover:-translate-y-1 transition-transform">
                            <h3 className="font-bold text-xl mb-2 text-royal-blue">Debates</h3>
                            <p className="text-gray-600">Building confidence and public speaking skills.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-lemon-yellow text-center group hover:-translate-y-1 transition-transform">
                            <h3 className="font-bold text-xl mb-2 text-royal-blue">Science Club</h3>
                            <p className="text-gray-600">Fostering innovation and scientific inquiry.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
