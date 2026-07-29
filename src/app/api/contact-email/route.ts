//import nodemailer from 'nodemailer';
import { Resend } from 'resend';

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_TOKEN);
  //pour envoyer le mail avec resend il faut configurer une adresse DNS via un nom de domain
  //remplacer  from: 'onboarding@resend.dev' par l'adresse de votre domaine
  // en local pourt tester dans src\app\userboard\save-profil
  // dans actionVerif line 69 dans address mettez simplement votre mail perso pour recevoir le mail
  console.log('----> sending mail....');
  const body = await req.json();
  console.log('body --> ', body);
  console.log('address --> ', body.address);
  console.log('subject --> ', body.subject);
  console.log('message --> ', body.message);

  try {
    const result = resend.emails.send({
      from: 'onboarding@resend.dev',
      to: ` ${body.address} `,
      subject: ` ${body.subject} `,
      html: `${body.message}`,
    });

    console.log('RESULT =', result);

    return Response.json(result);
  } catch (e) {
    console.error('ERROR =', e);

    return Response.json({ error: String(e) }, { status: 500 });
  }
}
