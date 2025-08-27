export interface Character {
  slug: string;
  name: string;
  bio: string;
  image: string;
  headerImage: string;
  colour: string;
  description: string;
  profile: {
    nicknames: string;
    birthday: string;
    gender: string;
    sexuality: string;
    pronouns: string;
    occupation: string;
    height: string;
    nationality: string;
  },
  backstory: string;
  links: {
    pinterest: string;
    spotify: string;
  },
  connections: { slug: string; connection: string; }[]
}

export interface Colours {
  background: string;
  foreground: string;
}