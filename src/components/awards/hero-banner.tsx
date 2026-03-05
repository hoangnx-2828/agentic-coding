import Image from "next/image";

export function HeroBanner() {
  return (
    <div
      className="relative flex h-auto min-h-[300px] w-full items-end justify-start bg-cover bg-center lg:h-[547px]"
      style={{
        backgroundImage: "url('/images/awards/keyvisual-awards.png')",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0) 52.79%)",
        }}
      />
      <div className="relative z-10 flex flex-col gap-4 px-4 pb-12 sm:px-12 lg:px-36 lg:pb-16">
        <Image
          src="/images/root-further-logo.png"
          alt="ROOT FURTHER"
          width={338}
          height={150}
          className="h-auto w-[200px] lg:w-[338px]"
          priority
        />
        <p className="font-montserrat text-base font-bold leading-6 tracking-[0.15px] text-white">
          Sun* Annual Awards 2025
        </p>
      </div>
    </div>
  );
}
