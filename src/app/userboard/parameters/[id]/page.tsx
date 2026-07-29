import { auth } from '@/auth';
import { fetchCustomerInfo } from '@/src/app/datas/data';
import { Metadata } from 'next';
import { redirect } from 'next/dist/client/components/navigation';
import Link from 'next/link';
import DeleteButtonClient from '@/src/app/components/userAccountDelete';
import BackbuttonHelper from '@/src/app/components/BackbuttonHelper';
import VerifButton from '@/src/app/components/VerifProfilButton';
//import { saveVerificationCode } from "@/src/app/components/helper";

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params; // 👈 important
  const parsedId = parseInt(id);

  const session = await auth(); // ✅ récup session serveur
  console.log('session ', session);

  const userId = session?.user?.id;
  const sessionArray = {
    id: session?.user?.id,
    name: session?.user?.name,
    email: session?.user?.email,
  };
  console.log('📌sessionArray ', sessionArray);
  console.log('Session utilisateur :', userId);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (String(userId) !== String(id)) {
    redirect('/login');
  }

  const customer = await fetchCustomerInfo(parsedId);

  console.log('📌customer ==> ', customer);
  console.log('💡customer INFO  ==> ', customer?.info);

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackbuttonHelper
          link={`/userboard/dashboard/${String(customer.id)}`}
        />{' '}
        /Parametres
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ⚙️ Parametres
      </div>

      <div className="lg:ml-16">
        <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
          👤 MODIFIER MON AVATAR
        </h2>
        <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
          <Link href={`/userboard/image/${String(customer.id)}`}>
            Cliquez ici pour uploader un nouvel avatar
          </Link>
        </h3>
      </div>
      {customer.info.length > 0 && customer?.verified === false && (
        <div className="lg:ml-16">
          <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
            💭 MODIFIER MON PROFIL
          </h2>
          <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
            <Link href={`/userboard/update-profil/${String(customer.id)}`}>
              Cliquez ici pour modifier votre profil
            </Link>
          </h3>

          <VerifButton
            data="Verifier / Valider votre profil"
            className="cursor-pointer ml-5 mt-4 text-sm text-blue-400 font-semibold"
            session={sessionArray}
          />

          {/* <Link href={`/userboard/profil-verif/${String(customer.id)}`}>Vérifier/Valider votre profil</Link>*/}
        </div>
      )}

      {customer.info.length > 0 && customer?.verified === true && (
        <div className="lg:ml-16">
          <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
            💭 MODIFIER MON PROFIL
          </h2>
          <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
            <Link href={`/userboard/update-profil/${String(customer.id)}`}>
              Cliquez ici pour modifier votre profil
            </Link>
          </h3>
        </div>
      )}

      {customer.info.length <= 0 && customer?.verified === false && (
        <div className="lg:ml-16">
          <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
            💭 COMPLETER MON PROFIL
          </h2>
          <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
            <Link href={`/userboard/save-profil/${String(customer.id)}`}>
              Cliquez ici pour completer votre profil
            </Link>
          </h3>
        </div>
      )}

      <div className="lg:ml-16">
        <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
          ​⚡​ SECURISER LE MOT DE PASSE
        </h2>
        <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
          <Link href={`/userboard/question-password/${String(customer.id)}`}>
            Cliquez ici pour securiser votre mot de passe
          </Link>
        </h3>
      </div>

      <div className="lg:ml-16">
        <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
          🔑 MODIFIER MON MOT DE PASSE
        </h2>
        <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
          <Link href={`/userboard/password/${String(customer.id)}`}>
            Cliquez ici pour modifier votre mot de passe
          </Link>
        </h3>
      </div>

      <div className="lg:ml-16">
        <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
          🔒 MON MOT DE PASSE PERDU / RENOUVELLEMENT
        </h2>
        <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
          <Link href={`/userboard/renew-password/${String(customer.id)}`}>
            Cliquez ici pour renouveller votre mot de passe
          </Link>
        </h3>
      </div>

      <div className="lg:ml-16">
        <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
          🛠️ MODIFIER MON EMAIL
        </h2>
        <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
          <Link href={`/userboard/modify-email/${String(customer.id)}`}>
            Cliquez ici pour modifier votre email
          </Link>
        </h3>
      </div>

      {customer.role !== 'ADMIN' && (
        <div className="lg:ml-16">
          <h2 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
            😡 SUPPRIMER MON COMPTE
          </h2>
          <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
            cliquez ici pour supprimer votre compte attention cette action est
            irreversible
          </h3>
          <div className="flex flex-col p-5 w-fit">
            <DeleteButtonClient userId={id} />
          </div>
        </div>
      )}
    </div>
  );
}
