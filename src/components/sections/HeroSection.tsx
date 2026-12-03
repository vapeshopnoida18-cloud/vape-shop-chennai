import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Vape Shop Chennai Featured Banner"
      className="w-full border-b border-slate-200 bg-white"
    >
      <a href="#products" className="block w-full">
        {/* Desktop Banner */}
        <div className="hidden w-full md:block">
          <Image
            src="/banner/banner1.png"
            alt="Vape Shop Chennai — 100% Authentic Vapes, Pods & 30-Min Express Delivery"
            width={1920}
            height={680}
            priority
            sizes="100vw"
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Mobile Banner */}
        <div className="block w-full md:hidden">
          <Image
            src="/banner/mobilebanner1.png"
            alt="Vape Shop Chennai — 100% Authentic Vapes, Pods & 30-Min Express Delivery"
            width={900}
            height={1000}
            priority
            sizes="100vw"
            className="h-auto w-full object-cover"
          />
        </div>
      </a>
    </section>
  );
}
