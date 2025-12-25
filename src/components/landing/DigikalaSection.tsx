import Image from "next/image";
import DigikalaImage from "../../../public/digikala.png";

export default function DigikalaSection() {
  return (
    <section className="bg-[#1f3b8b]">
      <Image src={DigikalaImage} alt="digikala" className="w-full h-auto" />
    </section>
  );
}
