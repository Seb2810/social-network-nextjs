'use client';

import { useRouter } from 'next/navigation';
//import type { MouseEvent, ReactNode } from "react";
import { saveVerificationCode } from '@/src/app/components/helper';
//import { ReactNode } from "react";

type Session = {
  id: string;
  name: string;
  email: string;
};

type BackbuttonHelperProps = {
  session: Session;
  className?: string;
  data?: string;
};

function generateRandom(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const specialChars = '!@#$%&*?';
  const allChars = uppercase + lowercase + numbers + specialChars;

  // Ensure at least one of each required type
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += specialChars[Math.floor(Math.random() * specialChars.length)];

  // Fill remaining 7 characters with random characters from all sets
  for (let i = password.length; i < 12; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle to randomize character positions
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
}

export default function VerifButton({
  session,
  className,
  data,
}: BackbuttonHelperProps) {
  console.log('💢 session ', session?.id);
  const router = useRouter();

  const handleClick = async () => {
    console.log('GENERATE CODE');

    try {
      const code = generateRandom();

      console.log('code ', code);

      await saveVerificationCode(Number(session?.id), code);

      //send mail wit pswd
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: session?.name,
          email: session?.email,
          // address: session?.user?.email, temporairement
          address: 'seb.collinet01@gmail.com',
          subject: 'Code de vérification du profil',
          message: `Bonjour ${session?.name} <br/> Vous trouverez le code de verification ci-dessous <br/> ${code} <br/> <br/> Merci de bien vouloir renseigner le formulaire <br/> <br/> `,
        }),
      });

      // Redirection
      router.push(`/userboard/profil-verif/${session?.id}`);
    } catch (err) {
      console.error('Database Error:', err);

      return {
        success: false,
      };
    }
  };

  return (
    <button type="button" className={className} onClick={handleClick}>
      {data}
    </button>
  );
}
