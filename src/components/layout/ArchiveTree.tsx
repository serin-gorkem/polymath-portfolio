"use client";

type ArchiveTreeProps = {
  src: string;
  alt?: string;
};

export default function ArchiveTree({
  src,
  alt = "",
}: ArchiveTreeProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Ağacı en alta sabitleyen ana katman */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="
            select-none
            object-contain
            object-bottom

            /* Desktop */
            w-[1100px]
            max-w-[92vw]

            /* Tablet */
            md:w-[1200px]

            /* Mobile denemesi:
               Ağacı büyütüyoruz, dallar taşabilir */
            max-md:w-[170vw]
            max-md:max-w-none
            max-md:translate-y-0
          "
        />
      </div>

      {/* Alt gradient: kökün devamı var hissi */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-[24vh]
          bg-gradient-to-t
          from-black
          via-black/90
          to-transparent
        "
      />

      {/* Hafif genel vignette, opsiyonel ama iyi durur */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(0,0,0,0.18)_72%,rgba(0,0,0,0.55)_100%)]
        "
      />
    </div>
  );
}