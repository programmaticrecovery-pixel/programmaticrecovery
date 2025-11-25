
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
type HeaderProps = {
    title: string;
    linkTitle: string;
    linkUrl: string;
};

export default function Header({title, linkTitle, linkUrl}: HeaderProps) {
    return(
        <div className="w-full p-10 relative">
            {/* 1. BACKGROUND IMAGE */}
            <div className="absolute inset-0 w-full h-full">
                   <Image 
                     src={'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg'}
                     alt="header background"
                     fill
                     className="object-cover"
                     priority
                   />
            </div>


            <div className="absolute z-0 inset-0 h-full w-full bg-black/60"></div>
            <div className="relative z-10">
            <div className="">
                <h1 className="text-[rgb(90,153,255)] text-[48px] leading-[57.6px] font-medium">
                    {title}
                </h1>
            </div>

            <div className="flex gap-[5px]">
                <Link href={'/'}>
                <p className="text-xl text-blue-500">Home</p>
                </Link>

                <ChevronRight className="text-lg text-white"/>

                <Link href={linkUrl}>
                <p className="text-white text-xl">{linkTitle}</p>
                </Link>
            </div>
            </div>
        </div>
    )
};
