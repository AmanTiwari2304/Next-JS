"use client";
import { useParams } from "next/navigation";

export default function UserProfile() {
  const params = useParams();

  return (
    <div>
      <h1 className="text-center">Profile</h1>
      <p>
        User Profile Page{" "}
        <span className="p-2 ml-2 rounded bg-orange-500 text-black">
          {params.id}
        </span>
      </p>
    </div>
  );
}

