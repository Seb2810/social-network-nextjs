import { SimpleRegistrationForm } from './Login';
//import  Form  from './Loginuser';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customers',
};

export default async function Page() {
  return (
    <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
      <SimpleRegistrationForm />
    </div>
  );
}
