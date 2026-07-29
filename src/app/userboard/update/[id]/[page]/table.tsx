import Link from 'next/link';
//import { lusitana } from '../../../ui/fonts';
import { PostAuthors } from '@/src/app/datas/definitions';
import stripHtmlAndTruncate from '@/src/app/components/turncatehtml';
import BackButton from '@/src/app/components/BackButton';
import SafeHtml from '@/src/app/components/SafeHtml';
import EditButton from '@/src/app/components/PublishButton';
//import {fetchCustomers} from './../lib/data';
//import {useRouter} from "next/navigation"
//import router from 'next/router';
import Image from 'next/image';

export default async function PostTable({
  articles,
  limit,
  offset,
  id,
}: {
  articles: PostAuthors[];
  limit: number;
  offset: number;
  id: number;
}) {
  console.log('articles ', articles);
  console.log(limit, ', offset ', offset);
  console.log('Auteur ID : ', id);
  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Mon Espace
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        📝 Mes Articles
      </div>

      <div className="mt-6 flow-root">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-md bg-gray-50 p-2 md:pt-0">
              <div className="md:hidden">
                {articles?.map((article) => (
                  <div
                    key={article.id}
                    className="mb-2 w-full rounded-md bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4">
                      <div className="mb-2 flex flex-col  gap-3">
                        <p className="font-bold tracking-tight">
                          <Link href={`/onepost/${article.id}`}>
                            {' '}
                            {article.title}{' '}
                          </Link>
                        </p>

                        <div className="text-sm">
                          <div className=" text-gray-500">
                            <div>
                              {' '}
                              Published:
                              {article.published ? '✅ Yes' : '❌ No'}{' '}
                            </div>

                            <div className="mt-2">
                              {article?.group?.image ? (
                                <Image
                                  src={`/api/group-image/${article.groupId}`}
                                  alt="group avatar"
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
                              {article?.group?.name ? (
                                <div className="mt-2">
                                  {' '}
                                  {article.group.name}{' '}
                                </div>
                              ) : (
                                <div className="mt-2"> Public </div>
                              )}
                            </div>

                            <div>
                              {' '}
                              {
                                <EditButton
                                  id={article.id}
                                  activate={article.published}
                                />
                              }{' '}
                            </div>
                          </div>
                          <div className=" text-gray-800">
                            <SafeHtml
                              html={stripHtmlAndTruncate(article.content, 300)}
                            />
                          </div>

                          <div className=" text-gray-900 font-semibold">
                            {article?.author?.image ? (
                              <Image
                                src={`/api/avatar/${article.authorId}`}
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
                          </div>
                        </div>
                        <div>
                          {' '}
                          <Link href={`/userboard/edit/${article.id}`}>
                            ✏️ Edit
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <table className="table-fixed hidden min-w-full rounded-md text-gray-900 md:table">
                <thead className="rounded-md bg-gray-50 text-left text-sm font-normal">
                  <tr>
                    <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                      <b> Title</b>
                    </th>
                    <th scope="col" className="px-3 py-5 font-medium">
                      <b> Content</b>
                    </th>
                    <th scope="col" className="px-3 py-5 font-medium">
                      <b>Author </b>
                    </th>
                    <th scope="col" className="px-3 py-5 font-medium">
                      <b>Published</b>
                    </th>
                    <th scope="col" className="px-3 py-5 font-medium">
                      <b>Edit</b>
                    </th>
                    <th scope="col" className="px-3 py-5 font-medium">
                      <b>Groupe</b>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 text-gray-900">
                  {articles.map((article, i) => (
                    <tr key={i} className="group">
                      <td className="whitespace-nowrap bg-white  px-4 py-5 text-sm lg:text-md">
                        <div className="w-24 h-auto font-semibold tracking-tight">
                          <Link href={`/onepost/${article.id}`}>
                            {' '}
                            {article.title}{' '}
                          </Link>
                        </div>
                      </td>
                      <td className="w-40 h-autowhitespace-nowrap bg-white px-4 py-5 text-sm">
                        <div className="w-96 h-auto">
                          <SafeHtml
                            html={stripHtmlAndTruncate(article.content, 300)}
                          />
                        </div>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {article?.author?.image ? (
                          <Image
                            src={`/api/avatar/${article.authorId}`}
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
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        <p> {article.published ? '✅ Yes' : '❌ No'} </p>
                        <p className="mt-2">
                          {' '}
                          {
                            <EditButton
                              id={article.id}
                              activate={article.published}
                            />
                          }{' '}
                        </p>
                      </td>
                      <td>
                        <Link href={`/userboard/edit/${article.id}`}>
                          ✏️ Edit
                        </Link>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {article?.group?.image ? (
                          <Image
                            src={`/api/group-image/${article.groupId}`}
                            alt="group avatar"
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
                        {article?.group?.name ? (
                          <p className="mt-2"> {article.group.name} </p>
                        ) : (
                          <p className="mt-2"> Public </p>
                        )}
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
