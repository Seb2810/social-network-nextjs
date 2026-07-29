'use client';

import { useRef, useState } from 'react';
import { toast } from 'sonner';
import Image from 'next/image';
//import BackButton from "@/src/app/components/BackButton";
export default function AvatarUpload({ id }: { id: string }) {
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleUpload = async () => {
    if (!file) {
      toast.error('Vous devez choisir une image avant');
      return;
    }
    try {
      const formData = new FormData();

      formData.append('file', file);
      formData.append('userId', id);

      const res = await fetch(`/api/upload-avatar/`, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error();
      }

      toast.success('Avatar mis à jour');
      // reset state
      setFile(null);

      // reset input file
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    } catch (error) {
      toast.error('Erreur upload', error);
    }
    //const data = await res.json();

    // console.log(data);
  };

  return (
    <div className="w-full">
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        👤 Avatar
      </div>

      <div className="lg:ml-16">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              setFile(e.target.files[0]);
            }
          }}
          className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
        />

        <button
          onClick={handleUpload}
          className="ml-5 bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
        >
          Upload
        </button>

        {file && (
          <Image
            src={URL.createObjectURL(file)}
            className="w-20 h-20 rounded-full object-cover"
            width={500}
            height={500}
            alt="Picture of the author"
          />
        )}
      </div>
    </div>
  );
}
