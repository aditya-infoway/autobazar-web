import React from "react";

const banners = [
    {
        id: "banner-1",
        src: "/img/banners/a-b-1.webp",
        alt: "AutoBazar Promotional Banner 1",
        href: "/vehicles", // change to whatever this banner should link to
    },
    {
        id: "banner-2",
        src: "/img/banners/a-b-2.webp",
        alt: "AutoBazar Promotional Banner 2",
        href: "/vehicles", // change to whatever this banner should link to
    },
];

export default function PromoBannerSet() {
    return (
        <section className="w-full py-4 px-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5 max-w-7xl mx-auto">
                {banners.map((banner) => (
                    <a
                        key={banner.id}
                        href={banner.href}
                        className="group block w-full overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300"
                    >
                        <img
                            src={banner.src}
                            alt={banner.alt}
                            loading="lazy"
                            className="w-full h-auto object-contain transform transition-transform duration-500 group-hover:scale-105"
                        />
                    </a>
                ))}
            </div>
        </section>
    );
}