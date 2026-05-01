import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const photos = [
    {
        title: 'Komari Light House',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625871/IMG_1889_asnlpn.jpg',
        description: 'A serene view of Komari Lighthouse standing against the coastal sky, captured during golden hour.'
    },
    {
        title: 'Mirissa Coconut Hill',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625871/IMG_2733_dygugp.jpg',
        description: 'Iconic palm trees lining the cliffs of Mirissa, overlooking the endless blue of the Indian Ocean.'
    },
    {
        title: 'Boats in the Beach',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625869/IMG_2573_ezpbbr.jpg',
        description: 'Fishing boats resting along the shoreline, capturing the calm rhythm of coastal life.'
    },
    {
        title: 'Tea Estate',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625862/IMG_2778_hgddbl.jpg',
        description: 'Lush green tea plantations stretching across rolling hills, showcasing Sri Lanka’s natural beauty.'
    },
    {
        title: 'Coconut Sunset',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625860/IMG_1815_p6h5ql.jpg',
        description: 'Silhouetted coconut trees against a warm sunset sky, creating a peaceful tropical atmosphere.'
    },
    {
        title: 'Minimal Mood',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625853/IMG_6522_angd55.jpg',
        description: 'A minimal composition focusing on simplicity, light, and negative space to evoke calmness.'
    },
    {
        title: 'Komari Light House',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625871/IMG_1889_asnlpn.jpg',
        description: 'A serene view of Komari Lighthouse standing against the coastal sky, captured during golden hour.'
    },
    {
        title: 'Mirissa Coconut Hill',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625871/IMG_2733_dygugp.jpg',
        description: 'Iconic palm trees lining the cliffs of Mirissa, overlooking the endless blue of the Indian Ocean.'
    },
    {
        title: 'Boats in the Beach portrait',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625868/IMG_2576_lc71qs.jpg',
        description: 'Fishing boats resting along the shoreline, capturing the calm rhythm of coastal life.'
    },
    {
        title: 'Tea Estate',
        image: 'https://res.cloudinary.com/dychh3ucd/image/upload/v1777625862/IMG_2778_hgddbl.jpg',
        description: 'Lush green tea plantations stretching across rolling hills, showcasing Sri Lanka’s natural beauty.'
    }
];

export default function Photography() {
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    return (
        <section id="photography" className="py-12 bg-[var(--color-bg)] relative">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="mb-12 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Photography
                    </h2>
                    <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
                        A collection of moments captured through my lens — blending creativity, emotion, and storytelling.
                    </p>
                </div>

                {/* Masonry Layout */}
                <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4 space-y-4">
                    {photos.map((photo) => (
                        <motion.div
                            key={photo.title}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="break-inside-avoid cursor-pointer group mb-4"
                            onClick={() => setSelectedPhoto(photo)}
                        >
                            <div className="relative overflow-hidden rounded-xl">
                                <img
                                    src={photo.image}
                                    alt={photo.title}
                                    className="w-full max-h-[220px] object-contain transition-transform duration-500 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-end p-2">
                                    <p className="text-white text-sm font-medium">
                                        {photo.title}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedPhoto && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Background */}
                        <motion.div
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedPhoto(null)}
                        />

                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative z-10 max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-xl"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedPhoto(null)}
                                className="absolute top-4 right-4 bg-black text-white p-2 rounded-full"
                            >
                                <X size={20} />
                            </button>

                            {/* Image */}
                            <img
                                src={selectedPhoto.image}
                                alt={selectedPhoto.title}
                                className="w-full max-h-[80vh] object-contain"
                            />

                            {/* Details */}
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-2">
                                    {selectedPhoto.title}
                                </h3>
                                <p className="text-gray-600">
                                    {selectedPhoto.description}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}