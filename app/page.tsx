// app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-9xl font-bold">Investify Wrapped</h1>
      <h2 className="text-4xl mt-5 text-gray-600 font-">
        A year-in-review for your investments.
      </h2>

      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 bg-black text-white rounded">
          Connect to Brokerage
        </button>

        <button className="px-6 py-3 border rounded">
          Try Demo Mode
        </button>
      </div>
    </main>
  );
}

// export default function Home() {
//   return (
//     <main className="relative min-h-screen bg-paper grain speckles overflow-hidden">
//       <CornerGraphic />

//       <div className="relative mx-auto max-w-6xl px-6 py-16">
//         <div className="relative">
//           <Doodles />
//           <HeroTitle />
//         </div>

//         <p className="mt-10 max-w-xl text-lg text-black/80">
//           Upload your Wealthsimple trades and get a Spotify-Wrapped style recap of your year:
//           top holdings, biggest wins, biggest Ls, and your trading persona.
//         </p>

//         <div className="mt-10 flex flex-wrap gap-3">
//           <button className="rounded-full bg-black px-6 py-3 text-white font-semibold shadow-[0_6px_0_rgba(0,0,0,0.4)] active:translate-y-[2px]">
//             Upload CSV
//           </button>
//           <button className="rounded-full border-2 border-black px-6 py-3 font-semibold shadow-[0_6px_0_rgba(0,0,0,0.2)] active:translate-y-[2px]">
//             Try Demo Mode
//           </button>
//         </div>

//         <div className="mt-12 flex flex-wrap gap-2 text-sm">
//           {["Top holdings", "Biggest win/loss", "Trades by day", "Persona", "Share card"].map((t) => (
//             <span key={t} className="rounded-full border border-black/60 bg-white/60 px-3 py-1">
//               {t}
//             </span>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// }
// function CornerGraphic() {
//   return (
//     <div className="pointer-events-none absolute inset-0 overflow-hidden">
//       {/* Checkerboard */}
//       <div
//         className="absolute -right-24 -bottom-24 h-[520px] w-[520px] opacity-90"
//         style={{
//           backgroundImage:
//             "linear-gradient(90deg, rgba(0,0,0,.85) 50%, transparent 50%), linear-gradient(rgba(0,0,0,.85) 50%, transparent 50%)",
//           backgroundSize: "52px 52px",
//           borderRadius: "9999px",
//           filter: "contrast(1.1)",
//           maskImage:
//             "radial-gradient(circle at 70% 70%, black 0 55%, transparent 70%)",
//           WebkitMaskImage:
//             "radial-gradient(circle at 70% 70%, black 0 55%, transparent 70%)",
//         }}
//       />

//       {/* Concentric rings */}
//       <div
//         className="absolute -right-36 -bottom-36 h-[720px] w-[720px]"
//         style={{
//           background:
//             "repeating-radial-gradient(circle, rgba(0,0,0,.9) 0 18px, transparent 18px 54px)",
//           opacity: 0.35,
//           borderRadius: "9999px",
//           maskImage:
//             "radial-gradient(circle at 72% 72%, black 0 58%, transparent 75%)",
//           WebkitMaskImage:
//             "radial-gradient(circle at 72% 72%, black 0 58%, transparent 75%)",
//         }}
//       />
//     </div>
//   );
// }

// function HeroTitle() {
//   return (
//     <div className="relative inline-block">
//       {/* Black bar behind */}
//       <div className="absolute left-0 top-1/2 -z-10 h-[72px] w-[110%] -translate-y-1/2 bg-black/90" />

//       {/* Big green shadow title */}
//       <div className="relative text-[92px] leading-[0.85] tracking-tight font-black">
//         <span className="absolute -top-10 left-8 -z-10 rotate-[-6deg] text-[#9ad318] drop-shadow-[0_6px_0_rgba(0,0,0,0.55)]">
//           investify
//         </span>

//         {/* Foreground white title */}
//         <span className="relative text-white drop-shadow-[0_5px_0_rgba(0,0,0,0.85)]">
//           wrapped
//         </span>
//       </div>
//     </div>
//   );
// }

// function Doodles() {
//   return (
//     <svg
//       className="pointer-events-none absolute -right-6 -top-16 h-52 w-52 opacity-90"
//       viewBox="0 0 200 200"
//       fill="none"
//     >
//       <path
//         d="M40 120c40-40 70-10 110-60M70 150c25-45 80-30 110-85"
//         stroke="black"
//         strokeWidth="3"
//         strokeLinecap="round"
//       />
//       <path
//         d="M120 20c5 35 30 55 60 60M135 30c25 20 45 35 55 65"
//         stroke="black"
//         strokeWidth="3"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }





// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
