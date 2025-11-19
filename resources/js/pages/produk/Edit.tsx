import { useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, Product } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Products', href: '/produk' },
    { title: 'Edit', href: '#' },
];

interface EditProps {
    Product: Product;
}

export default function Edit({ Product }: EditProps) {
    const { data, setData, post, errors, processing } = useForm({
        title: Product.title,
        description: Product.description,
        price: Product.price.toString(),
        stock: Product.stock.toString(),
        category: Product.category,
        image: null as File | null,
        _method: 'PUT',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(`/produk/${Product.id}`, {
            forceFormData: true,
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Produk" />
            <main className="p-6 flex justify-center items-center min-h-screen bg-gray-100">
                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
                    <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Edit Produk</h1>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-full">
                            <label className="block text-gray-700 font-medium mb-1">Title</label>
                            <input
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Enter Product Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                            {errors.title && <div className="text-red-500">{errors.title}</div>}
                        </div>
                        <div className="col-span-full">
                            <label className="block text-gray-700 font-medium mb-1">Description</label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Enter Description"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            ></textarea>
                            {errors.description && <div className="text-red-500">{errors.description}</div>}
                        </div>
                        <div className="col-span-full">
                            <label className="block text-gray-700 font-medium mb-1">Price</label>
                            <input
                                type="number"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                placeholder="Price of Product"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                            {errors.price && <div className="text-red-500">{errors.price}</div>}
                        </div>
                        <div className="col-span-full">
                            <label className="block text-gray-700 font-medium mb-1">Stock</label>
                            <input
                                type="number"
                                value={data.stock}
                                onChange={(e) => setData('stock', e.target.value)}
                                placeholder="Stock of Product"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                            {errors.stock && <div className="text-red-500">{errors.stock}</div>}
                        </div>
                        <div className="col-span-full">
                            <label className="block text-gray-700 font-medium mb-1">Category</label>
                            <select
                                value={data.category}
                                onChange={(e) => setData('category', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="">Pilih Category</option>
                                <option value="food">Food</option>
                                <option value="beverage">Beverage</option>
                                <option value="snack">Snack</option>
                                <option value="other">Other</option>
                            </select>
                            {errors.category && <div className="text-red-500">{errors.category}</div>}
                        </div>
                        <div className="col-span-full">
                            <label className="block text-gray-700 font-medium mb-1">Image</label>
                            {Product.image && (
                                <div className="mb-4">
                                    <p className="text-sm text-gray-600 mb-2">Current Image:</p>
                                    <img
                                        src={`/storage/${Product.image}`}
                                        alt="Current Image"
                                        className="w-32 h-32 object-cover rounded-lg shadow-sm"
                                    />
                                </div>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                            <p className="text-sm text-gray-500 mt-1">Leave empty to keep current image</p>
                            {errors.image && <div className="text-red-500">{errors.image}</div>}
                        </div>
                        <div className="col-span-full mt-4">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-200 text-lg font-semibold disabled:bg-blue-400"
                                disabled={processing}
                            >
                                {processing ? 'Updating...' : 'Update Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </AppLayout>
    );
}