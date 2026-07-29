import { Metadata } from 'next';
import { auth } from '@/auth';
import { redirect } from 'next/dist/client/components/navigation';
import { GroupFormProps } from '@/src/app/datas/definitions';
import { fetchMyGroups } from '@/src/app/datas/data';

import GroupTable from './table';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({
  params,
}: {
  params: { id: string };
  groupFormProps: GroupFormProps;
}) {
  const { id } = await params; // 👈 important
  const parsedId = parseInt(id);

  const session = await auth(); // ✅ récup session serveur
  const userId = session?.user?.id;
  console.log('Session utilisateur :', userId);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (String(userId) !== String(id)) {
    redirect('/actform');
  }

  const groups = await fetchMyGroups(parsedId);

  //console.log(' customer id ' , customer);

  return <GroupTable groups={groups} />;
}
