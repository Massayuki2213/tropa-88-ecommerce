import campo from '../assets/images/campo.jpg';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[560px] md:min-h-[640px] flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
      {/* Background image */}
      <img
        src={campo}
        alt="Campo ao entardecer"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(33,24,16,0.55) 0%, rgba(33,24,16,0.42) 45%, rgba(33,24,16,0.72) 100%)',
        }}
      />

      {/* Badge */}
      <div className="relative z-10 border-2 border-[#c8a064] rounded-full w-24 h-24 flex flex-col items-center justify-center text-[#c8a064] mb-[30px]">
        <span className="font-serif font-bold text-[26px] leading-none">88</span>
        <span className="font-mono text-[7px] tracking-[0.2em] mt-[2px]">TROPA</span>
      </div>

      {/* Tagline */}
      <span className="relative z-10 font-mono text-[12px] tracking-[0.24em] uppercase text-[#e9c987] mb-[22px] [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">
        Coleção 2026 · Couro &amp; Algodão
      </span>

      {/* Headline */}
      <h1 className="relative z-10 font-serif font-bold text-[40px] sm:text-[52px] md:text-[66px] leading-[1.0] tracking-[-0.02em] text-[#f9f1e2] max-w-[780px] mb-[26px] [text-shadow:0_2px_18px_rgba(0,0,0,0.45)]">
        Do campo à cidade,
        <br />
        <span className="italic text-[#e6c684]">com estilo.</span>
      </h1>

      {/* Subheading */}
      <p className="relative z-10 text-[17px] md:text-[18px] leading-[1.6] text-[#eaddc6] max-w-[480px] mb-[38px] [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
        Peças de design e alta qualidade, garimpadas no balcão de Ibiúna.
        Agora a tropa inteira compra online — e o Brasil todo recebe.
      </p>

      {/* CTAs */}
      <div className="relative z-10 flex flex-wrap gap-[14px] justify-center">
        <a
          href="/colecao"
          className="bg-[#c8a064] hover:bg-[#d8b478] text-[#3a2a1d] px-[34px] py-4 rounded text-[14px] font-bold uppercase tracking-[0.04em] transition-colors"
        >
          Ver coleção
        </a>
        <a
          href="/ariat"
          className="border-[1.5px] border-[#c8a064] text-[#f6ecd9] hover:bg-[#c8a064]/15 px-[34px] py-4 rounded text-[14px] font-bold uppercase tracking-[0.04em] transition-colors"
        >
          Linha Ariat
        </a>
      </div>
    </section>
  );
}
