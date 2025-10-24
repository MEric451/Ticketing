import React from "react";
import Image from "next/image";
import Link from "next/link";
import tt2 from "@/images/tt2.png";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import SearchBar from "./SearchBar";
import { Button } from "./ui/button";

function Header() {
  return (
    <div className="border-b border-gray-300">
      <div className="flex flex-col lg:flex-row items-center gap-4 p-3">
        <div className="flex items-center justify-between w-full lg:w-auto">
          <Link href="/" className="font-bold">
            <Image
              src={tt2}
              width={100}
              height={100}
              alt="logo"
              className="w-24 lg:w-18"
            />
          </Link>
          <div className="lg:hidden">
            {/* if signed in, render userbutton, if signed out render sign in button */}
            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <Button
                  className="bg-gray-100 text-gray-800 px-3 py-1.5
                 text-sm rounded-lg hover:bg-gray-200 transition border border-gray-200"
                >
                  Sign In
                </Button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>

        {/* Search Bar */}
        <div className="w-full lg:max-w-2xl">
          <SearchBar />
        </div>

        {/* Desktop View */}
        <div className="hidden lg:block ml-auto">
          <SignedIn>
            <div className="flex items-center gap-3">
              <Link href="/seller">
                <Button
                  className="bg-blue-600 text-gray-800 text-white px-3 py-1.5 text-sm rounded-lg hover:bg-blue-700
              transition border border-gray-300"
                >
                  Sell Tickets
                </Button>
              </Link>

              <Link href="/tickets">
                <Button
                  className="bg-gray-100 text-gray-800 px-3 py-1.5 text-sm rounded-lg hover:bg-gray-200
              transition-all border border-gray-300"
                >
                  My Tickets
                </Button>
              </Link>
              <UserButton />
            </div>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button
                className="bg-gray-100 text-gray-800 px-3 py-1.5 text-sm
              rounded-lg hover:bg-gray-200 transiton border border-gray-300"
              >
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden w-full flex jusify-center gap-3">
          <SignedIn>
            <Link href="/seller" className="flex-1">
              <Button
                className="w-full bg-blue-600 text-white px-3 py-1.5 text-sm rounded-lg hover:bg-blue-700
              transition"
              >
                Sell Tickets
              </Button>
            </Link>

            <Link href="/tickets" className="flex-1">
              <Button
                className="w-full bg-gray-100 text-gray-800 px-3 py-1.5 text-sm rounded-lg hover:bg-gray-200
              transition border border-gray-300"
              >
                My Tickets
              </Button>
            </Link>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button
                className="bg-gray-100 text-gray-800 px-3 py-1.5 text-sm
              rounded-lg hover:bg-gray-200 transiton border border-gray-300"
              >
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </div>
  );
}

export default Header;
