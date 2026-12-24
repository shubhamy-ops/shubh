import { Button } from "@/components/ui/button";
import {db} from "../lib/db";
import Image from "next/image";

export default function Home() {

  const user = db.user.


  return (
   <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
    <button>
      Get started
    </button>
   </div>
  );
}
