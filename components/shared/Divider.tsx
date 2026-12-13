import Image from "next/image";

export default function Divider() {
  return (
    <div className="flex justify-center py-12">
      <Image
        src="https://res.cloudinary.com/dmkjnuolr/image/upload/v1786086583/Decorative_Divider_fkh8b2.png"
        alt="Temple Divider"
        width={300}
        height={60}
      />
    </div>
  );
}