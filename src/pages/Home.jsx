import LeftColumn from "../component/LeftColumn";
import RightColumn from "../component/RightColumn";

export default function Home() {
  return (
    <div className="border-t border-gray-300 text-[13px]">

      <div className="max-w-full mx-auto flex gap-6 px-4 py-6">

        <LeftColumn/>
        <RightColumn/>

      </div>
      
    </div>
  );
}
