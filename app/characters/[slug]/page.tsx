import ConnectionsBite from "@/components/characters/connectionsbite";
import Header from "@/components/characters/header";
import ProfileBite from "@/components/characters/profilebite";
import { characters } from "@/data/characters";
import { Character } from "@/types";
import Markdown from "markdown-to-jsx";

interface CharactersProps {
  params: Promise<{ slug: string }>
}

export default async function Characters({ params }: CharactersProps) {
  const { slug } = await params;

  const character = characters.filter((chara: Character) => chara.slug === slug)[0];
 
  const colours = {
    background: `bg-${character.colour}-900`,
    foreground: `bg-${character.colour}-600`,
  }

  return (
    <div className={`w-full flex flex-col items-center gap-5 ${colours.background}`}>

      {/* TOP SECTION */}
      <Header character={character} colours={colours} />

      {/* DESCRIPTION */}
      <div className={`w-full md:w-5/6 lg:w-2/3 ${colours.foreground} relative opacity-90 shadow p-10 flex flex-col gap-5`}>
        <h2 className="text-white text-4xl font-bold">DESCRIPTION</h2>
        <div className="flex flex-col gap-2 text-lg">
          <Markdown>{character.description}</Markdown>
        </div>
      </div>

      {/* PROFILE */}
      <div className={`w-full md:w-5/6 lg:w-2/3 ${colours.foreground} relative opacity-90 shadow p-10 flex flex-col gap-5`}>
        <h2 className="text-white text-4xl font-bold">PROFILE</h2>
        <div className="flex flex-col gap-2 text-lg">

          {
            Object.entries(character.profile).map(([key, value]) => (
              <ProfileBite key={key} category={key} answer={value} />
            ))
          }

        </div>
      </div>

      {/* BACKSTORY */}
      <div className={`w-full md:w-5/6 lg:w-2/3 ${colours.foreground} relative opacity-90 shadow p-10 flex flex-col gap-5`}>
        <h2 className="text-white text-4xl font-bold">BACKSTORY</h2>
        <div className="flex flex-col gap-2 text-lg">
          <Markdown>{character.backstory}</Markdown>
        </div>
      </div>

      {/* CONNECTIONS */}
      <div className={`w-full md:w-5/6 lg:w-2/3 ${colours.foreground} relative opacity-90 shadow p-10 flex flex-col gap-5`}>
        <h2 className="text-white text-4xl font-bold">CONNECTIONS</h2>

        <div>

          {
            character.connections.map(connection => (
              <ConnectionsBite key={connection.slug} connection={connection} />
            ))
          }

        </div>

      </div>

    </div>
  )
}
