import ariatSpotlight from '../assets/images/ariat-spotlight.jpg';

export default function BrandSpotlight() {
  return (
    <section className="bg-[#8b4513] text-[#f6ecd9]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-16 py-16 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Text */}
        <div>
          <div className="inline-block border-2 border-[#e3cfa8] rounded-[3px] px-3 py-[5px] font-mono text-[11px] tracking-[0.16em] uppercase text-[#e3cfa8] mb-[22px]">
            Marca em destaque
          </div>
          <h3 className="font-serif font-bold text-[44px] md:text-[52px] leading-none mb-[18px]">
            Ariat
          </h3>
          <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#f0e0c6] max-w-[380px] mb-[30px]">
            Tecnologia e tradição costuradas na mesma peça. A camisa premium que
            já vende sozinha no balcão — agora pra todo o Brasil.
          </p>
          <a
            href="/ariat"
            className="inline-block bg-[#3a2a1d] hover:bg-[#2a1e15] text-[#e3cfa8] px-[30px] py-[15px] rounded text-[13px] font-bold uppercase tracking-[0.04em] transition-colors"
          >
            Ver linha Ariat
          </a>
        </div>

        {/* Image */}
        <div className="relative aspect-[5/4] border-2 border-[#e3cfa8] rounded-[5px] overflow-hidden">
          <img
            src={ariatSpotlight}
            alt="Camisa Ariat"
            className="w-full h-full object-cover object-[center_20%] block"
          />
        </div>
      </div>
    </section>
  );
}
