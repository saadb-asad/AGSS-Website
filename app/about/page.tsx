export default function AboutPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-royal-blue mb-8 text-center">About Us</h1>
            <div className="prose prose-lg mx-auto text-gray-700">
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-royal-blue mb-4">Our History</h2>
                    <p>
                        Azam Girls Secondary School has been a beacon of education for young women since its inception.
                        Founded with the vision of providing high-quality education that blends academic excellence with
                        character building, we have grown into a premier institution producing leaders in various fields.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-royal-blue mb-4">Mission Statement</h2>
                    <p>
                        Our mission is to empower girls through a comprehensive education system that fosters critical thinking,
                        creativity, and ethical values. We strive to create a supportive environment where every student can
                        discover her potential and contribute meaningfully to society.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-royal-blue mb-4">Principal's Message</h2>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <p className="italic text-gray-700 leading-relaxed relative pl-8">
                            <span className="absolute top-0 left-0 text-6xl text-blue-100 font-serif -mt-4">"</span>
                            "We believe that educating a girl is educating a nation. At Azam Girls Secondary School, we are committed to not just teaching subjects, but nurturing souls. We welcome you to join our community of learners."
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
