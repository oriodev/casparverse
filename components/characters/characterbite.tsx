import { Character } from "@/types";
import Link from "next/link";

interface CharacterBiteProps {
  character: Character;
}

const CharacterBite = ({ character }: CharacterBiteProps ) => {
  return (
    <Link href={`/characters/${character.slug}`}>
      <div
        className="w-[250px] h-[250px] bg-cover bg-center flex justify-end items-end p-2 rounded-xl hover:opacity-90 hover:cursor-pointer shadow-2xl"
        style={{ backgroundImage: `url(/${character.image})` }}
      > 
        <div className="text-white bg-black p-2 text-right">
          <p className="text-lg font-black">{character.name}</p>
        </div>
      </div>
    </Link>
  )
}

export default CharacterBite;