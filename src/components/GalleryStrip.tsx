import SmartImage from "@/components/SmartImage";

const gallery = [
  "https://source.unsplash.com/640x480/?cnc,wood",
  "https://source.unsplash.com/640x480/?wood,carving",
  "https://source.unsplash.com/640x480/?woodworking,tools",
  "https://source.unsplash.com/640x480/?joinery,wood",
  "https://source.unsplash.com/640x480/?wood,furniture",
  "https://source.unsplash.com/640x480/?laser,engraving,wood",
];

export default function GalleryStrip() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <h3 className="text-white text-xl font-semibold mb-6">Atölyeden Kareler</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {gallery.map((src, i) => (
            <div key={i} className="relative aspect-[4/3] rounded-md overflow-hidden">
              <SmartImage src={src} alt={`Galeri ${i + 1}`} label={`Galeri ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


