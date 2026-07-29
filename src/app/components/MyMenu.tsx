'use client';
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useSession } from 'next-auth/react';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ArrowDownRightIcon from '@heroicons/react/24/outline/ArrowDownRightIcon';
import AuthButton from '@/src/app/components/AuthButton';
import XMarkIcon from '@heroicons/react/24/outline/XMarkIcon';
import Bars3Icon from '@heroicons/react/24/outline/Bars3Icon';
import HomeIcon from '@heroicons/react/24/outline/HomeIcon';

const menuLink = [
  { name: 'Home', link: '/home', icon: HomeIcon },
  { name: 'Articles', link: '/articles/1/id/desc', icon: ArrowDownRightIcon },
];

type Menu = {
  name: string;
  id: number;
  role: 'ADMIN';
  link: string;
  icon: string;
};

export default function NavbarSimple({
  dataMenu,
  dataTitle,
  unreadCount,
}: {
  dataMenu: Menu[];
  dataTitle: string;
  unreadCount: number | null;
}) {
  const { data: session, status } = useSession();
  const [openNav, setOpenNav] = React.useState(false);
  //const [unreadCount, setUnreadCount] = useState(0);

  //const [dataMenu, setDataMenu] = useState<Menu[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  //const [dataTitle, setDataTitle] = useState<string>("");
  const [loadingTitle, setLoadingTitle] = useState<boolean>(true);
  const [errorTitle, setErrorTitle] = useState<string | null>(null);

  const router = useRouter();
  const userId = session?.user?.id;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [userId]);

  if (status === 'loading') return null;

  return (
    <nav className="mx-auto relative max-w-screen-xl px-6 py-3 fixed w-full z-20 top-0 start-0 bg-white shadow">
      {/* 🔹 TOP BAR */}
      <div className="flex items-center justify-between">
        {/* 🟢 LOGO (LEFT) */}
        <div className="flex items-left text-xl font-bold text-gray-700">
          {loadingTitle && dataTitle.length === 0 && (
            <h2 className="font-thin text-small ">Loading...</h2>
          )}

          {errorTitle && dataTitle.length === 0 && (
            <h2 className="font-thin text-small ">...Error</h2>
          )}
          {dataTitle ? <span>{dataTitle}</span> : <span>...</span>}
        </div>

        {/* 🔵 MENU CENTRÉ (DESKTOP) */}
        <ul className="hidden lg:flex items-center gap-6 mx-auto">
          {loading && [dataMenu].length == 0 && (
            <h2 className="font-thin text-sm">Loading...</h2>
          )}
          {error && [dataMenu].length == 0 && (
            <h2 className="font-thin text-sm ">Error loading menu...</h2>
          )}
          {dataMenu
            ? dataMenu.map((link) => {
                {
                  /*const Icon = link.icon;*/
                }

                return (
                  <li key={link.name}>
                    <Link
                      href={link.link}
                      className="flex items-center gap-2 text-blue-gray-900 hover:text-blue-500 transition-colors"
                    >
                      {/* Add Icon*/}
                      {/* <Icon className="w-5 h-5" />*/}
                      {/*  <span  className="w-5 h-5" >{link.icon}</span>*/}

                      <span>{link.name}</span>
                    </Link>
                  </li>
                );
              })
            : menuLink.map((link) => {
                {
                  /*const Icon = link.icon;*/
                }

                return (
                  <li key={link.name}>
                    <Link
                      href={link.link}
                      className="flex items-center gap-2 text-blue-gray-900 hover:text-blue-500 transition-colors"
                    >
                      {/* Add Icon*/}
                      {/* <Icon className="w-5 h-5" />*/}
                      {/*  <span  className="w-5 h-5" >{link.icon}</span>*/}

                      <span>{link.name}</span>
                    </Link>
                  </li>
                );
              })}

          {userId && (
            <li>
              <Link
                href={`/userboard/dashboard/${userId}`}
                className="flex items-center gap-2 text-blue-500"
              >
                <ArrowDownRightIcon className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
            </li>
          )}
        </ul>

        {/* 🔵 ICONE MESSAGE NON LUS */}
        <div className="flex items-center gap-4">
          {/* 🔵 message icon desktop + mobile */}
          <div
            className=" absolute left:1/3 lg:left-3/4 top-4 cursor-pointer"
            onClick={() => router.push(`/messages/${userId}`)}
          >
            <span className="text-2xl">💬</span>

            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
        </div>

        {/* 🟣 RIGHT (LOGIN + BURGER) */}
        <div className="flex items-center gap-4">
          {/* login desktop */}
          <div className="hidden lg:block">
            <AuthButton />
          </div>

          {/* burger mobile */}
          <button
            onClick={() => setOpenNav(!openNav)}
            className="lg:hidden focus:outline-none"
          >
            {openNav ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* 📱 MOBILE MENU */}
      <div className={`${!openNav ? 'hidden' : 'flex'} lg:hidden`}>
        <ul className="flex flex-col gap-4 mt-4">
          {loading && [dataMenu].length == 0 && (
            <h2 className="font-thin text-sm ">Loading...</h2>
          )}
          {error && [dataMenu].length == 0 && (
            <h2 className="font-thin text-sm ">Error loading menu...</h2>
          )}
          {dataMenu
            ? dataMenu.map((link) => {
                {
                  /*const Icon = link.icon;*/
                }

                return (
                  <li key={link.name}>
                    <Link
                      href={link.link}
                      className="flex items-center gap-2 text-blue-gray-900 hover:text-blue-500 transition-colors"
                    >
                      {/* Add Icon*/}
                      {/* <Icon className="w-5 h-5" />*/}
                      {/*  <span  className="w-5 h-5" >{link.icon}</span>*/}

                      <span>{link.name}</span>
                    </Link>
                  </li>
                );
              })
            : menuLink.map((link) => {
                {
                  /*const Icon = link.icon;*/
                }

                return (
                  <li key={link.name}>
                    <Link
                      href={link.link}
                      className="flex items-center gap-2 text-blue-gray-900 hover:text-blue-500 transition-colors"
                    >
                      {/* Add Icon*/}
                      {/* <Icon className="w-5 h-5" />*/}
                      {/*  <span  className="w-5 h-5" >{link.icon}</span>*/}

                      <span>{link.name}</span>
                    </Link>
                  </li>
                );
              })}

          {userId && (
            <li>
              <Link
                href={`/userboard/dashboard/${userId}`}
                className="flex items-center gap-2 text-blue-500"
              >
                <ArrowDownRightIcon className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
            </li>
          )}

          <li>
            <AuthButton />
          </li>
        </ul>
      </div>
    </nav>
  );
}
