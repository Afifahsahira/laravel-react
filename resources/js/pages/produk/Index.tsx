import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, Product } from '@/types';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/produk',
    },
];

interface IndexProps {
    Products: Product[];
}

export default function Index({ Products }: IndexProps) {
    const { flash } = usePage<{ flash?: { success?: string; error?: string } }>().props;
    const flashMessage = flash?.success || flash?.error;
    const [showAlert, setShowAlert] = useState(!!flashMessage);

    useEffect(() => {
        if (flashMessage) {
            const timer = setTimeout(() => setShowAlert(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMessage]);

    const handleDelete = (id: number) => {
        if (confirm('Apakah anda yakin akan menghapus produk ini?')) {
            router.delete(`/produk/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Produk" />
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Produk</h1>
                    <Link
                        href="/produk/create"
                        className="bg-gray-500 text-white px-4 py-1 rounded hover:bg-gray-600"
                    >
                        Create
                    </Link>
                </div>
                {showAlert && flashMessage && (
                    <Alert
                        variant="default"
                        className={`${
                            flash?.success ? 'bg-green-800' : 'bg-red-800'
                        } ml-auto max-w-md text-white`}
                    >
                        <AlertDescription className="text-white">
                            {flash?.success ? 'Success!' : 'Error!'} {flashMessage}
                        </AlertDescription>
                    </Alert>
                )}
                <br />
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white shadow rounded-lg">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="py-2 px-4 text-left border-b">Title</th>
                                <th className="py-2 px-4 text-left border-b">Description</th>
                                <th className="py-2 px-4 text-left border-b">Price</th>
                                <th className="py-2 px-4 text-left border-b">Stock</th>
                                <th className="py-2 px-4 text-left border-b">Image</th>
                                <th className="py-2 px-4 text-left border-b">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Products.map((produk) => (
                                <tr className="hover:bg-gray-50" key={produk.id}>
                                    <td className="py-2 px-4 border-b">{produk.title}</td>
                                    <td className="py-2 px-4 border-b">{produk.description}</td>
                                    <td className="py-2 px-4 border-b">{produk.price}</td>
                                    <td className="py-2 px-4 border-b">{produk.stock}</td>
                                    <td className="py-2 px-4 border-b">
                                        <img
                                            src={`/storage/${produk.image}`}
                                            alt={produk.title}
                                            width="200"
                                            height="200"
                                        />
                                    </td>
                                    <td className="py-2 px-4 border-b">
                                        <Link
                                            href={`/produk/edit/${produk.id}`}
                                            className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 mr-2"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(produk.id)}
                                            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                        >
                                            Delete
                                        </button>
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