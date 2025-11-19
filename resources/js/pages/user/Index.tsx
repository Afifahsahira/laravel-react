import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, User } from '@/types';
import { userdestroy } from '@/routes';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'User',
    href: '/user',
  },
];

interface IndexProps {
  users: User[];
}

export default function Index({ users }: IndexProps) {
  const { flash } = usePage<{ flash?: { success?: string; error?: string } }>().props;
  const flashMessage = flash?.success || flash?.error;
  const [showAlert, setShowAlert] = useState(flash?.success || flash?.error ? true : false);
  useEffect(() => {
    if (flashMessage) {
      const timer = setTimeout(() => setShowAlert(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [flashMessage]);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Users" />
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">User</h1>
          <button className="bg-gray-500 text-white px-4 py-1 rounded hover:bg-gray-600">
            <Link href="/user/create">Create</Link>
          </button>
        </div>
        {showAlert && flashMessage && (
          <Alert
            variant={'default'}
            className={`${flash?.success ? 'bg-green-800' : flash?.error ? 'bg-red-800' : ''} ml-auto max-w-md text-white`}
          >
            <AlertDescription className="text-white">
              {flash.success ? 'Success!' : 'Error!'} {''}
              {flashMessage}
            </AlertDescription>
          </Alert>
        )}
        <br />
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded-lg">
            <thead>
              <tr className="bg-gray-200">
                <th className="py-2 px-4 text-left border-b">Name</th>
                <th className="py-2 px-4 text-left border-b">Email</th>
                <th className="py-2 px-4 text-left border-b">Role</th>
                <th className="py-2 px-4 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr className="hover:bg-gray-50" key={user.id}>
                  <td className="py-2 px-4 border-b">{user.name}</td>
                  <td className="py-2 px-4 border-b">{user.email}</td>
                  <td className="py-2 px-4 border-b">{user.role}</td>
                  <td className="py-2 px-4 border-b">
                    <button className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 mr-2">
                      <Link href={`/user/${user.id}/edit`}>Edit</Link>
                    </button>
                    <Link
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      method="delete"
                      onClick={(e) => {
                        if (!confirm('Apakah anda yakin akan menghapus user ini?')) {
                          e.preventDefault();
                        }
                      }}
                      href={userdestroy(user.id)}
                    >
                      Delete
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}