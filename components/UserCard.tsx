import Image from "next/image";

interface UserCardProps{
    name: string;
    email: string;
    company:{
        name: string
    }
}

const UserCard = ({name, email, company}: UserCardProps) =>{
    return (
   <li className="flex items-center gap-3 rounded-sm border-2 border-zinc-400 bg-white px-4 py-3 m-1">
    <Image
        src = "/blobmon.png"
        alt = "The best Digimon ever."
        width = {96}
        height = {96}
        className="h-10 w-10 rounded-sm"
        />
    <span className="font-medium text-zinc-900">{name}</span>
    <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">{email}</span>
    <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">{company.name}</span>
    </li>
  );
}

export default UserCard;