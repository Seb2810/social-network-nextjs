/* eslint-disable @typescript-eslint/no-explicit-any */

/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { JSX, useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction } from './action';
import { useSession } from 'next-auth/react';
import { checkProfilSchema } from '@/src/app/datas/definitions';
import { $Enums } from '@prisma/client';

type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  image: Uint8Array<ArrayBufferLike>;
  role: $Enums.Role;
  deletedAt: Date | null;
  createdAt: Date;
  isActive: boolean;
  verified: boolean;
};
type UserInfo = {
  id: number;
  name: string;
  createdAt: Date;
  userId: number;
  civility: string;
  surname: string;
  numero: string;
  street: string;
  town: string;
  zipCode: string;
  age: string;
  interest: string[];
  user: User;
};

export type SignUpActionState = {
  fields?: {
    civility: string;
    name: string;
    surname: string;
    numero: string;
    street: string;
    town: string;
    zipCode: string;
    age: string;
    interest: string;
  };
  errors?: {
    civility: string;
    name: string;
    surname: string;
    numero: string;
    street: string;
    town: string;
    zipCode: string;
    age: string;
    interest: string;
  };
  success?: boolean;
  submiterror?: boolean;
};

type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    civility: string;
    name: string;
    surname: string;
    numero: string;
    street: string;
    town: string;
    zipCode: string;
    age: string;
    interest: string;
  };

  values?: {
    civility: string;
    name: string;
    surname: string;
    numero: string;
    street: string;
    town: string;
    zipCode: string;
    age: string;
    interest: string;
  };
};

type FieldName = keyof typeof checkProfilSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export function UpdateProfil({
  id,
  userInfo,
}: {
  id: string;
  userInfo: UserInfo;
}) {
  console.log('🚀 ~ file: form.tsx:24 ~ ModifyPassword ~ id:', id);

  const { data: session, status } = useSession();

  const initialState: FormState = {};

  const [name, setName] = useState(userInfo.name);
  const [surname, setSurname] = useState(userInfo.surname);
  const [civility, setCivility] = useState(userInfo.civility);
  const [numero, setNumero] = useState(userInfo.numero);
  const [street, setStreet] = useState(userInfo.street);
  const [town, setTown] = useState(userInfo.town);
  const [zipCode, setZipcode] = useState(userInfo.zipCode);
  const [age, setAge] = useState(userInfo.age);
  const [interest, setInterest] = useState<string>(
    userInfo.interest.join(', '),
  );

  const [state, formAction] = useActionState(loginAction, initialState);

  //const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥profil complete');
      // window.location.reload();   // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    civility: userInfo.civility,
    name: userInfo.name,
    surname: userInfo.surname,
    numero: userInfo.numero,
    street: userInfo.street,
    town: userInfo.town,
    zipCode: userInfo.zipCode,
    age: userInfo.age,
    interest: userInfo.interest.join(', '),
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  //const[motDePasse , setMotDePasse] = useState("");

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = checkProfilSchema.shape[name].safeParse(value);

    if (!result.success) {
      const error = result.error.issues.map((err: any) => err.message);

      console.log('validation error for field ', name, ' : ', error);

      setClientErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    } else {
      setClientErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  // loading session
  if (status === 'loading') {
    return <p>Loading...</p>;
  }
  /*
 if (session) {
    return (
      <div className="p-6">
        <h1 className="text-2xl text-green-500">
          Vous êtes déjà connecté
        </h1>

        <p>Bienvenue {session.user?.email}</p>
      </div>
    );
  }

  */

  return (
    <div className="w-full">
      <div className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl place-self-center">
        {!state?.success && (
          <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
            <h1 className="mb-3 text-2xl">Completer mon profil</h1>
            <form ref={formRef} action={formAction} noValidate>
              <div>
                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    civilité
                  </label>
                  <select
                    name="civility"
                    value={civility}
                    onBlur={(e) => validateField('civility', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setCivility(value);

                      validateField('civility', value);
                    }}
                    className={
                      clientErrors.civility || state?.errors?.civility
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  >
                    <option value="Mr">Mr</option>
                    <option value="Mme">Mme</option>
                  </select>

                  {clientErrors.civility ? (
                    <span className="text-red-600">
                      {clientErrors.civility[0]}
                    </span>
                  ) : state?.errors?.civility ? (
                    <span className="text-red-600">
                      {state.errors.civility[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Nom
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onBlur={(e) => validateField('name', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setName(value);

                      validateField('name', value);
                    }}
                    className={
                      clientErrors.name || state?.errors?.name
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.name ? (
                    <span className="text-red-600">{clientErrors.name[0]}</span>
                  ) : state?.errors?.name ? (
                    <span className="text-red-600">{state.errors.name[0]}</span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Prénom
                  </label>
                  <input
                    type="text"
                    name="surname"
                    value={surname}
                    onBlur={(e) => validateField('surname', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setSurname(value);

                      validateField('surname', value);
                    }}
                    className={
                      clientErrors.surname || state?.errors?.surname
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.surname ? (
                    <span className="text-red-600">
                      {clientErrors.surname[0]}
                    </span>
                  ) : state?.errors?.surname ? (
                    <span className="text-red-600">
                      {state.errors.surname[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Numéro de rue
                  </label>
                  <input
                    type="text"
                    name="numero"
                    value={numero}
                    onBlur={(e) => validateField('numero', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setNumero(value);

                      validateField('numero', value);
                    }}
                    className={
                      clientErrors.numero || state?.errors?.numero
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.numero ? (
                    <span className="text-red-600">
                      {clientErrors.numero[0]}
                    </span>
                  ) : state?.errors?.numero ? (
                    <span className="text-red-600">
                      {state.errors.numero[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Rue
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={street}
                    onBlur={(e) => validateField('street', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setStreet(value);

                      validateField('street', value);
                    }}
                    className={
                      clientErrors.street || state?.errors?.street
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.street ? (
                    <span className="text-red-600">
                      {clientErrors.street[0]}
                    </span>
                  ) : state?.errors?.street ? (
                    <span className="text-red-600">
                      {state.errors.street[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Ville
                  </label>
                  <input
                    type="text"
                    name="town"
                    value={town}
                    onBlur={(e) => validateField('town', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setTown(value);

                      validateField('town', value);
                    }}
                    className={
                      clientErrors.town || state?.errors?.town
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.town ? (
                    <span className="text-red-600">{clientErrors.town[0]}</span>
                  ) : state?.errors?.town ? (
                    <span className="text-red-600">{state.errors.town[0]}</span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Code Postal
                  </label>
                  <input
                    type="text"
                    name="zipCode"
                    value={zipCode}
                    onBlur={(e) => validateField('zipCode', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setZipcode(value);

                      validateField('zipCode', value);
                    }}
                    className={
                      clientErrors.zipCode || state?.errors?.zipCode
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.zipCode ? (
                    <span className="text-red-600">
                      {clientErrors.zipCode[0]}
                    </span>
                  ) : state?.errors?.zipCode ? (
                    <span className="text-red-600">
                      {state.errors.zipCode[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Age
                  </label>
                  <input
                    type="text"
                    name="age"
                    value={age}
                    onBlur={(e) => validateField('age', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setAge(value);

                      validateField('age', value);
                    }}
                    className={
                      clientErrors.age || state?.errors?.age
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.age ? (
                    <span className="text-red-600">{clientErrors.age[0]}</span>
                  ) : state?.errors?.age ? (
                    <span className="text-red-600">{state.errors.age[0]}</span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Centres d&apos;interets
                  </label>
                  <input
                    type="text"
                    name="interest"
                    value={interest}
                    onBlur={(e) => validateField('interest', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setInterest(value);

                      validateField('interest', value);
                    }}
                    className={
                      clientErrors.interest || state?.errors?.interest
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.interest ? (
                    <span className="text-red-600">
                      {clientErrors.interest[0]}
                    </span>
                  ) : state?.errors?.interest ? (
                    <span className="text-red-600">
                      {state.errors.interest[0]}
                    </span>
                  ) : null}
                </div>
              </div>

              <div
                className="flex h-8 items-end space-x-1"
                aria-live="polite"
                aria-atomic="true"
              >
                <span>
                  {state?.errors ? 'Errors in fields please check' : ''}
                </span>
                <span>
                  {state?.success ? 'Profil updated congratulation! !' : ''}
                </span>
                <span>{state?.message ? state?.message : ''}</span>
              </div>

              <SubmitButton />
            </form>
          </div>
        )}
        <div>{state?.success ? '✅️ Profil complete ' : ''}</div>
        <span>{state?.message ? state?.message : ''}</span>
      </div>
    </div>
  );
}

export default UpdateProfil;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Sending...' : 'Send'}
    </button>
  );
}
