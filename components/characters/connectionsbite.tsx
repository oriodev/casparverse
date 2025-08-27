import { characters } from "@/data/characters";
import { Character } from "@/types"
import Link from "next/link";

interface ConnectionsBiteProps {
  connection: { slug: string; connection: string; };
}

const ConnectionsBite = ({ connection }: ConnectionsBiteProps ) => {

  const character = characters.filter((chara: Character) => chara.slug === connection.slug)[0];
  
  return (
    <Link href={`/characters/${connection.slug}`}>
      <div
        className="w-[250px] h-[250px] bg-cover bg-center flex justify-end items-end p-2 rounded-xl hover:opacity-90 hover:cursor-pointer shadow-2xl"
        style={{ backgroundImage: `url(/${character.image})` }}
      > 
        <div className="text-white bg-black p-2 text-right">
          <p className="text-lg font-black">{character.name}</p>
          <p className="text-md">({connection.connection})</p>
        </div>
      </div>
    </Link>
  )
}

export default ConnectionsBite;