interface ProfileBiteProps {
  category: string;
  answer: string;
}

const ProfileBite = ({ category, answer }: ProfileBiteProps ) => {
  const capitalisedCategory = category[0].toUpperCase() + category.slice(1, category.length);

  return (
    <div className="border-2 rounded-2xl flex flex-wrap gap-2 p-3">
      <p className="font-bold">{ capitalisedCategory }:</p>
      <p>{ answer }</p>
    </div>
  )
}

export default ProfileBite;