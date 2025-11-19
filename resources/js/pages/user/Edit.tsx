import UserController from '@/actions/App/Http/Controllers/UserController';
import { userindex } from '@/routes';
import { Head, router, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'User',
    href: '/user',
  },
  {
    title: 'Edit',
    href: '', // Tambahkan href kosong untuk current page
  },
];

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface EditProps {
  user: User;
}

export default function Edit({ user }: EditProps) {
  const { data, setData, put, processing, errors } = useForm({
    name: user.name || '',
    email: user.email || '',
    password: '',
    role: user.role || '',
  });

  const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault();
    put(`/user/${user.id}`, {
      preserveScroll: true,
      onSuccess: () => {
        // Optional: Clear password field after success
        setData('password', '');
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Edit User" />
      
      <div className="p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Edit User</CardTitle>
              <CardDescription>Update user details below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-6">
                {/* Name */}
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    autoFocus
                    tabIndex={1}
                    autoComplete="name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    placeholder="Full name"
                  />
                  <InputError message={errors.name} className="mt-2" />
                </div>

                {/* Email */}
                <div className="grid gap-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    tabIndex={2}
                    autoComplete="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    placeholder="email@example.com"
                  />
                  <InputError message={errors.email} className="mt-2" />
                </div>

                {/* Password */}
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    tabIndex={3}
                    autoComplete="new-password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    placeholder="Leave blank to keep current password"
                  />
                  <InputError message={errors.password} className="mt-2" />
                  <p className="text-xs text-muted-foreground">
                    Kosongkan jika tidak ingin mengubah password
                  </p>
                </div>

                {/* Role */}
                <div className="grid gap-2">
                  <Label htmlFor="role">Role</Label>
                  <select
                    id="role"
                    tabIndex={4}
                    autoComplete="role"
                    required
                    value={data.role}
                    onChange={(e) => setData('role', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Pilih Role</option>
                    <option value="admin">Admin</option>
                    <option value="kitchen">Kitchen</option>
                    <option value="kasir">Kasir</option>
                    <option value="waiters">Waiter</option>
                  </select>
                  <InputError message={errors.role} className="mt-2" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between gap-4">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => router.visit('/user')}
                tabIndex={6}
                disabled={processing}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="w-full"
                tabIndex={5}
                disabled={processing}
                data-test="update-user-button">
                {processing && <LoaderCircle className="h-4 w-4 animate-spin mr-2" />}
                Update User
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </AppLayout>
  );
}