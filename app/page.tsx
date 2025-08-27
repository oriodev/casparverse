'use client'

import CharacterBite from "@/components/characters/characterbite";
import { characters } from "@/data/characters";
import { useRef } from "react";
import { FaArrowAltCircleDown } from "react-icons/fa";

export default function Home() {
  const exploreRef = useRef<HTMLDivElement>(null);

  const scrollToNextSection = () => {
    if (exploreRef.current) {
      exploreRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>

      {/* TOP SCREEN */}
      <div className="w-screen h-screen bg-cyan-800 flex flex-col justify-center items-center">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl md:text-8xl font-black">CASPARVERSE</h1>
          <p className="text-center">novels and short stories about a bunch of chaotic gay idiots</p>
        </div>
        <FaArrowAltCircleDown 
          size={50}
          className="absolute bottom-[70px] hover:cursor-pointer hover:opacity-80 transition"
          onClick={scrollToNextSection}
        />
      </div>

      <div ref={exploreRef} className="w-screen md:h-screen bg-cyan-900 flex flex-col items-center pt-20 gap-10">

        <h1 className="text-3xl md:text-7xl font-black">EXPLORE</h1>

        {/* CHARACTER WIKI */}
        <div className="w-full p-10 flex flex-col items-center md:items-start gap-5">

          <h2 className="text-2xl md:text-6xl font-bold">THE IDIOTS</h2>

          <div className="flex flex-wrap justify-center md:justify-start gap-5">

            {
              characters.map(character => (
                <CharacterBite key={character.slug} character={character} />
              ))
            }

          </div>

        </div>

      </div>

    </div>
  );
}
