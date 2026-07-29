'use client';
import { useSession, signOut } from 'next-auth/react';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  ArrowDownRightIcon,
} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { socket } from '@/lib/socket';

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

function AuthButton() {
  const { data: session, status } = useSession();
  //const userId = session?.user?.id;

  const router = useRouter();

  const handleLogout = async () => {
    if (socket.connected) console.log('socket.io is connected.');

    socket.disconnect(); // Inform the server about disconnection
    try {
      await signOut({ redirect: false });
      router.refresh(); // 🔥 IMPORTANT
    } catch (e) {
      console.error('logout error', e);
    }
  };

  React.useEffect(() => {
    if (session?.user?.id && socket.connected) {
      socket.emit('userConnected', Number(session.user.id));

      console.log('🔥 emit connection to socket.io');
    }
  }, [session]);

  if (status === 'loading') return null;

  if (session?.user?.id) {
    return (
      <button
        onClick={handleLogout}
        className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border rounded shadow"
      >
        Logout
      </button>
    );
  }

  return (
    <Link href="/actform">
      <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
        Login
      </button>
    </Link>
  );
}

export default function NavbarSimple() {
  const { data: session, status } = useSession();
  const [openNav, setOpenNav] = React.useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const [dataMenu, setDataMenu] = useState<Menu[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [dataTitle, setDataTitle] = useState<string>('');
  const [loadingTitle, setLoadingTitle] = useState<boolean>(true);
  const [errorTitle, setErrorTitle] = useState<string | null>(null);

  const router = useRouter();
  const userId = session?.user?.id;

  React.useEffect(() => {
    // 3. Créer une fonction asynchrone à l'intérieur du useEffect
    const fetchDataTitle = async () => {
      try {
        setLoadingTitle(true);

        console.log('sending api title ----');

        const response = await fetch(`/api/title-site/`);
        console.log('🩸reponse title ', response.body);
        if (!response.ok) {
          throw new Error(`Erreur HTTP ! Statut : ${response.status}`);
        }

        const result = await response.json();

        setDataTitle(result);

        console.log('🔱🔱  dataTitle ', dataTitle);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setErrorTitle(err.message || 'Une erreur est survenue');
      } finally {
        setLoadingTitle(false);
      }
    };

    fetchDataTitle();
  }, []);

  React.useEffect(() => {
    // 3. Créer une fonction asynchrone à l'intérieur du useEffect
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/menu/`);

        if (!response.ok) {
          throw new Error(`Erreur HTTP ! Statut : ${response.status}`);
        }

        const result = await response.json();

        setDataMenu(result); // Stocker les données
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err.message || 'Une erreur est survenue');
      } finally {
        setLoading(false); // Arrêter le chargement dans tous les cas
      }
    };

    fetchData();
  }, []);

  React.useEffect(() => {
    async function fetchUnread() {
      if (!userId) return; // Ensure userId is available before making the request
      const res = await fetch(`/api/unread-count?userId=${userId}`);
      const data = await res.json();
      setUnreadCount(data.count);
    }
    console.log('🔥unread count in Navbar ', unreadCount);

    fetchUnread();

    const handleResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);

    // eslint-disable-next-line react-hooks/exhaustive-deps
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
            className=" absolute left-3/4 top-4 cursor-pointer"
            onClick={() => router.push(`/messages/${userId}`)}
          >
            <span className="text-2xl">💬</span>

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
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
