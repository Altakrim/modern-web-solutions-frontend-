import Image from "next/image";
import heroImage from "../public/hero.jpg";

export default function hero() {
    return (
    <div 
      className="relative w-full h-96 flex items-center justify-between gap-8 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(/hero.jpg)` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Section */}
      <div className="relative z-10 flex-1 px-8">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg">
          Welcome to our Modern Website
        </h1>
        <p className="text-xl text-white/90 mt-4 drop-shadow-md">
          Your journey starts here
        </p>
      </div>

      {/* Image Section */}
      <div className="relative z-10 flex-1 flex justify-center px-8">
        <Image 
          src={heroImage} 
          alt="Hero" 
          width={300} 
          height={300} 
          className="rounded-lg shadow-2xl w-auto h-auto"
        />
      </div>
    </div>
    )
}
    
