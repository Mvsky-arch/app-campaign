"use client";
import SearchComponent from "@/items/component/SearchComponent";
import Listing from "@/items/component/thumbnail/Listing";
import Link from "next/link";
import { campaignList } from "@/config/data";

const Home = () => {
  return (
    <div className="flex flex-col space-y-8">
      <SearchComponent />
      <ul className="w-6xl mx-auto grid grid-cols-5 gap-4">
        {campaignList.map((campaign, key) => {
          return (
            <li key={key}>
              <Link href={`/campaign/${campaign.id}`}>
                <Listing listing={campaign} />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Home;
