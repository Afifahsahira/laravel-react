import UserController from '@/actions/App/Http/Controllers/UserController';
import { usercreate } from '@/routes';
import { Head, router } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'User',
    href: '/user',
  },
];

export default function Create() {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="p-8">
        <Form
          {...UserController.store.form()}
          resetOnSuccess={['password']}
          disableWhileProcessing
          className="flex flex-col gap-6">
          {({ processing, errors }) => (
            <>
              <Card className="max-w-2xl mx-60">
                <CardHeader>
                  <CardTitle>Add User</CardTitle>
                  <CardDescription>Enter your details below to create a new user</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-6">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        autoFocus
                        tabIndex={1}
                        autoComplete="name"
                        name="name"
                        placeholder="Full name"
                      />
                      <InputError message={errors.name} className="mt-2" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email address</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        tabIndex={2}
                        autoComplete="email"
                        name="email"
                        placeholder="email@example.com"
                      />
                      <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        required
                        tabIndex={3}
                        autoComplete="new-password"
                        name="password"
                        placeholder="Password"
                      />
                      <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="role">Role</Label>
                      <select
                        id="role"
                        name="role"
                        tabIndex={4}
                        autoComplete="role"
                        required
                        className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Pilih Role</option>
                        <option value="admin">Admin</option>
                        <option value="kitchen">Kitchen</option>
                        <option value="kasir">Kasir</option>
                        <option value="waiter">Waiter</option>
                      </select>
                      <InputError message={errors.role} className="mt-2" />
                    </div>
                  </div>
                  <br /><br />
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    type="submit"
                    className="mt-2 w-full"
                    tabIndex={5}
                    data-test="add-user-button">
                    {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                    Save
                  </Button>
                </CardFooter>
              </Card>
            </>
          )}
        </Form>
      </div>
    </AppLayout>
  );
}