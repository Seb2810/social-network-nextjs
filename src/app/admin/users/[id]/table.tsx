import Link from 'next/link';
import TotalDeleteButton from '../../admin-ui/totalDelete-button';
import DeleteButton from '../../admin-ui/deletebutton';
import ActivateButton from '../../admin-ui/activateButton';
import { $Enums } from '@prisma/client';
import Image from 'next/image';

type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  image: Uint8Array<ArrayBufferLike>;
  role: $Enums.Role;
  deletedAt: Date | null;
  isActive: boolean;
};

export default async function CustomersTable({
  customers,
  limit,
  offset,
}: {
  customers: User[];
  limit: number;
  offset: number;
}) {
  console.log(limit, ', offset ', offset);
  // const customers  = await fetchCustomerslimits(limit, offset);

  return (
    <div>
      <h1 className="tracking-tight mb-8 text-xl md:text-2xl font-semibold text-gray-900">
        Customers
      </h1>

      <div className="mt-6 flow-root">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-md bg-gray-50 p-2 md:pt-0">
              <div className="md:hidden">
                {customers?.map((customer) => (
                  <div
                    key={customer.id}
                    className="mb-2 w-full rounded-md bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4">
                      <div className="flex items-center mb-2 gap-3">
                        <div className="text-sm text-black-500">
                          {customer?.image ? (
                            <Image
                              src={`/api/avatar/${customer.id}`}
                              alt="avatar"
                              width={40}
                              height={40}
                              className="rounded-full object-cover"
                            />
                          ) : (
                            <div className="relative flex-shrink-0">
                              <div className="w-10 h-10 bg-gray-300 rounded-full" />

                              {/* Online dot */}
                            </div>
                          )}
                          <b>
                            <Link href={`/admin/adminuser-info/${customer.id}`}>
                              🔎​ {customer.name}
                            </Link>
                          </b>

                          <br />
                          {customer.email}
                          <br />
                          {customer.isActive ? 'Active✅' : 'Inactive❌'}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 mb-5 ml-5 p-3 ">
                      {customer.isActive ? (
                        <DeleteButton userId={String(customer.id)} />
                      ) : (
                        <ActivateButton userId={String(customer.id)} />
                      )}
                      <TotalDeleteButton userId={String(customer.id)} />
                    </div>
                  </div>
                ))}
              </div>

              <table className="table-fixed hidden min-w-full rounded-md text-gray-900 md:table ">
                <thead className="rounded-md bg-gray-50 text-left text-sm font-normal">
                  <tr className="border border-solid-yellow w-full">
                    <th
                      scope="col"
                      className="px-4 py-5  border border-solid-red font-medium sm:pl-6"
                    >
                      <b> Avatar </b>
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-5  border border-solid-red font-medium sm:pl-6"
                    >
                      <b> Name </b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5  border border-solid-red font-medium"
                    >
                      <b> Email </b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5   border border-solid-red font-medium"
                    >
                      <b> Statut </b>
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-5   border border-solid-red font-medium"
                    >
                      <b> Disactivate </b>
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-5  border border-solid-red font-medium"
                    >
                      <b> Delete</b>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 text-gray-900">
                  {customers.map((customer) => (
                    <tr key={customer.id} className="group">
                      <td className="whitespace-nowrap bg-white  px-4 py-5 text-sm">
                        {customer?.image ? (
                          <Image
                            src={`/api/avatar/${customer.id}`}
                            alt="avatar"
                            width={40}
                            height={40}
                            className="rounded-full object-cover"
                          />
                        ) : (
                          <div className="relative flex-shrink-0">
                            <div className="w-10 h-10 bg-gray-300 rounded-full" />

                            {/* Online dot */}
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap bg-white py-5 pl-4 pr-3 text-sm text-black group-first-of-type:rounded-md group-last-of-type:rounded-md sm:pl-6">
                        <div className="flex items-center gap-3">
                          <p>
                            <b>
                              <Link
                                href={`/admin/adminuser-info/${customer.id}`}
                              >
                                🔎​ {customer.name}
                              </Link>
                            </b>
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {customer.email}
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {customer.isActive ? 'Active✅' : 'Inactive❌'}
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {customer.isActive ? (
                          <DeleteButton userId={String(customer.id)} />
                        ) : (
                          <ActivateButton userId={String(customer.id)} />
                        )}
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm"></td>

                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        <TotalDeleteButton userId={String(customer.id)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
