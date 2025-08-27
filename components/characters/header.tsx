import { Character, Colours } from "@/types";
import { FaPinterest, FaSpotify } from "react-icons/fa";

interface HeaderProps {
  character: Character;
  colours: Colours;
}

const Header = ({ character, colours }: HeaderProps ) => {

  return (
      <div className={`w-full md:w-5/6 lg:w-2/3 ${colours.foreground} relative opacity-90 shadow`}>

        {/* HEADER IMAGE */}
        <div
          className="w-full h-[300px] bg-cover bg-center"
          style={{ backgroundImage: `url(/${character.headerImage})` }}
        >

          {/* CHARACTER IMAGE */}
          <div
            className={`border-8 relative bottom-[-170px] left-1/2 transform -translate-x-1/2 rounded-full w-[250px] h-[250px] bg-cover bg-center shadow`}
            style={{backgroundImage: `url(/${character.image})`}}
          />
        </div>

        {/* NAME AND DESCRIPTION */}
        <div className="w-full flex flex-col items-center gap-6 pt-40 pb-10">
          <h1 className="font-bold text-white text-6xl">{character.name}</h1>
          <p className="text-lg text-white italic text-center">{character.bio}</p>
          <div className="flex gap-5">
            <a href={character.links.spotify} target="__blank">
              <FaSpotify size={30} className="hover:opacity-80 transition" />
            </a>
            <a href={character.links.pinterest} target="__blank">
              <FaPinterest size={30} className="hover:opacity-80 transition" />
            </a>
          </div>
        </div>
      </div>
  )
}

export default Header;