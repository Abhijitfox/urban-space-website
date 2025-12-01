import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
const OurStory = () => {
    return (
        <section className="w-full bg-[#E8EAEF] py-24 flex justify-center">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6">

                {/* LEFT CONTENT */}
                <div className="flex flex-col justify-center pl-10">
                    <p className="text-xl text-gray-600 mb-4 ml-1">Our story</p>
                    <h2 className="text-4xl md:text-4xl font-semibold text-gray-800 leading-tight mb-6">
                        Transforming cities with<br />innovative urban spaces
                    </h2>

                    <p className="text-gray-600 mb-8 max-w-md">
                        Designing vibrant, sustainable, and people-focused environments that
                        enhance connectivity, elevate community living, and shape the future
                        of modern urban development.
                    </p>


                    <button
                        className="px-3 py-2 shadow-md rounded-lg bg-gradient-to-r 
                         from-sky-600 to-teal-500 text-white 
                         font-semibold hover:scale-[1.02] transition flex items-center gap-2 w-fit"
                    >
                        READ MORE<FontAwesomeIcon icon={faArrowRight} />
                    </button>
                </div>

                {/* RIGHT IMAGE */}
                <div className="flex justify-center items-center">
                    <img
                        // src="/our-story/10001.jpg"
                        src="/our-story/ourStory.webp"

                        alt="Our Story"
                        className="w-full h-[500px] object-cover rounded-md"
                    />
                </div>

            </div>
        </section>
    );
};

export default OurStory;
