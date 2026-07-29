// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function stripHtmlAndTruncate(html: string, maxLength = 120) {
  const text = html.replace(/<[^>]*>/g, '');

  if (text.length <= maxLength) return text;

  return text.slice(0, maxLength) + '...';
}
