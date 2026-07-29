import Link from 'next/link';
//import { lusitana } from '.././../ui/fonts';
import { PostAuthors } from '@/src/app/datas/definitions';
import DeletePostButton from '../../../components/deletepost-button';
import SafeHtml from '@/src/app/components/SafeHtml';
//import {fetchCustomers} from './../lib/data';
//import {useRouter} from "next/navigation"
//import router from 'next/router';

function truncate(text: string, maxLength: number) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

export default async function PostTable({
  articles,
  limit,
  offset,
  id,
}: {
  articles: PostAuthors[];
  limit: number;
  offset: number;
  id: string;
  // published: boolean;
}) {
  console.log('articles ', articles);
  console.log(limit, ', offset ', offset);
  console.log('Auteur ID : ', id);
  return (
    <div>
      <h1 className="mb-8 ml-8 mt-5 tracking-tight lg:ml-20 text-md  text-gray-900">
        Tous les articles de l&apos;auteur : <b>{articles[0]?.author.name}</b>
      </h1>

      <div className="mt-6 flow-root">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle m-5">
            <div className="overflow-hidden rounded-md bg-gray-50 p-2 md:pt-0">
              <div className="md:hidden">
                {articles?.map((article) => (
                  <div
                    key={article.id}
                    className="mb-2 w-full rounded-md bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4">
                      <div className="mb-2 flex flex-col  gap-3">
                        <p className="text-lg font-bold first-letter:uppercasetracking-tight">
                          <Link href={`/onepost/${article.id}`}>
                            {' '}
                            {truncate(article.title, 25)}{' '}
                          </Link>
                        </p>

                        <br />
                        <div className="text-sm text-gray-500">
                          Published: {article.published}
                          <SafeHtml html={truncate(article.content, 425)} />
                          <Link
                            href={`admin/adminuser-info/${article.author.id}`}
                          >
                            🔎{article.author.name}
                          </Link>
                        </div>
                        <div
                          className="mt-5 mb-5 ml-5 p-3 font-semibold 
                             box-border m-0 text-xl"
                        >
                          <Link href={`/admin/adminedit/${article.id}`}>
                            ✏️ Edit
                          </Link>
                          <DeletePostButton id={Number(article.id)} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <table className="table-fixed hidden min-w-full rounded-md text-gray-900 md:table">
                <thead className="rounded-md bg-gray-50 text-left text-sm font-normal">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-5 text-gray-700 font-medium sm:pl-6"
                    >
                      <b> Title</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b> Content</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Author </b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Published</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Edit</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Delete</b>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 text-gray-900">
                  {articles.map((article, i) => (
                    <tr key={i} className="group">
                      <td className="whitespace-nowrap bg-white  px-4 py-5 text-sm">
                        <div className="w-24 h-auto text-sm text-gray-900 font-bold first-letter:uppercase tracking-tight">
                          <Link href={`/onepost/${article.id}`}>
                            {' '}
                            {truncate(article.title, 25)}{' '}
                          </Link>
                        </div>
                      </td>
                      <td className="w-40 h-autowhitespace-nowrap bg-white px-4 py-5 text-sm">
                        <div className="w-96 h-auto">
                          <SafeHtml html={truncate(article.content, 425)} />
                        </div>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        <Link
                          href={`/admin/adminuser-info/${article.author.id}`}
                        >
                          🔎{article.author.name}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {article.published ? '✅ Yes' : '❌ No'}
                      </td>
                      <td>
                        <Link href={`/adminedit/${article.id}`}>✏️ Edit</Link>
                      </td>
                      <td>
                        <DeletePostButton id={Number(article.id)} />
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
