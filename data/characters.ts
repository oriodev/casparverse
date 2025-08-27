import { Character } from "@/types";

export const characters: Character[] = [
  {
    slug: 'caspar-jones',
    name: 'Caspar Jones',
    bio: 'Golden retriever surfer boy.',
    image: 'cas.png',
    headerImage: 'casbg.jpg',
    colour: 'cyan',
    description: 'Caspar is a silly golden retriever of a boy. He was a professional surfer as a teenager but gave it up when he ran away from Australia and begun travelling the world.',
    profile: {
      nicknames: 'Cas, Angel, Bug, Goblin',
      birthday: 'August 17th 1999',
      gender: 'Cis Guy',
      sexuality: 'Queer',
      pronouns: 'He/Him',
      occupation: 'Surfer/Bartender/Youth Worker',
      height: '5"10',
      nationality: 'Australian'
    },
    backstory: 'Caspar grew up on the Australian coast.' +
    'He got put into surfing classes after being diagnosed with ADHD at three and immediately fell in love. ' +
    'He fell in love with Jacob, a boy in his class, at thirteen, shortly after his mother walked out on him and his father.<p><br>' +
    'At seventeen, Caspar came second in the Junior World Surfing Championship, proposed to Jacob, and got into college with a full scholarship. ' +
    'However, his father came home one night, drunk, and upon catching him kissing Jacob, attempted to kill him. ' +
    'Jacob got in the way, trying to protect him, and drowned in their swimming pool.' +
    'Caspar hit his father over the head with a wine bottle and tried to save Jacob. There was nothing he could do.<p><br>' +
    'He fled the country, fearing that he had killed his father, and ended up in his fathers holiday home in Italy. ' +
    'There, he started bartending, met Billie, and travelled Europe, developing an alcohol problem in the process of running from his past. ' +
    'At twenty, he met Sebastian and fell insanely in love, only to have his heart broken a few months later. ' +
    'Caspar and Billie ran to New York, and then to California.',
    links: {
      spotify: 'https://open.spotify.com/playlist/5oRN5qDFTAhbAyXNYtaBmM?si=082986921235412e',
      pinterest: 'https://uk.pinterest.com/biteoforio/to-santa-monica/chara-cas/'
    },
    connections: [
      {
        slug: 'luca-yang',
        connection: 'Best Friend & Husband'
      }
    ]
  },
  {
    slug: 'luca-yang',
    name: 'Luca Yang',
    bio: 'Autistic genius. Absolute fucking sweetheart.',
    image: 'lucabear.jpg',
    headerImage: 'lucabg.jpg',
    colour: 'emerald',
    description: 'Luca is an autistic genius with a PhD in Marine Biology and about two social skills total. He loves chocolate cake and scuba diving and taking out a mountain of books from the library every week.',
    profile: {
      nicknames: 'Lu, Baby',
      birthday: 'October 11th 1997',
      gender: 'Trans Guy',
      sexuality: 'Gay',
      pronouns: 'He/Him',
      occupation: 'Marine Biologist',
      height: '5"5',
      nationality: 'Chinese/British'
    },
    backstory: 
      'Luca grew up in London, English within a Chinese Christian community. <p><br>' +
      'He had a twin brother who his parents adored. Being perceived as the girl, ' +
      'Luca was pushed to the sidelines and looked down on for his weight, genius, and autism. <p><br>' +
      'With the help of his mentor, he escaped to university at seventeen and studied Marine Biology, graduating a year early ' +
      'at the top of his class, and then going on to get a PhD. <p><br>' +
      'After a couple of years working at a research facility in St Andrews, ' +
      'Luca was offered a position in Santa Monica, California, and he took it, looking for a fresh start.',
    links: {
      spotify: 'https://open.spotify.com/playlist/64gIZfRIOZbWXBVsxvAXNW?si=d7717712b31e48e9',
      pinterest: 'https://uk.pinterest.com/biteoforio/to-santa-monica/chara-luca/'
    },
    connections: [
      {
        slug: 'caspar-jones',
        connection: 'Best Friend & Husband'
      }
    ]
  }
]