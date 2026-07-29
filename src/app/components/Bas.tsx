'use client';
//import { Typography } from "@material-tailwind/react";
import Image from 'next/image';
export default function FooterWithLogo() {
  return (
    <footer className="mt-auto row-start-3 flex gap-6 flex-wrap items-center justify-center">
      <div className="flex flex-row flex-wrap items-center justify-center gap-y-6 gap-x-12 bg-white text-center md:justify-between">
        <Image
          src="/png-transparent-tailwind-css-hd-logo.png"
          width={500}
          height={500}
          alt="Picture of the tailwind"
          className="w-10"
        />
        <ul className="flex flex-wrap items-center gap-y-2 gap-x-8">
          <li>
            <h2 className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500">
              About Us
            </h2>
          </li>
          <li>
            <h2 className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500">
              License
            </h2>
          </li>
          <li>
            <h2 className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500">
              Contribute
            </h2>
          </li>
          <li>
            <h2 className="font-normal transition-colors hover:text-blue-500 focus:text-blue-500">
              Contact Us
            </h2>
          </li>
        </ul>
      </div>
      <hr className="my-8 border-blue-gray-50" />
      <h3 className="text-center font-normal">&copy; 2023 Material Tailwind</h3>
    </footer>
  );
}
