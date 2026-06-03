import { Head, router, usePage, Link } from "@inertiajs/react";
import { useState } from "react";

export default function Index({ documents }) {
    const { auth } = usePage().props;

    const [title, setTitle] = useState("");
    const [search, setSearch] = useState("");

    const createDocument = () => {
        if (!title.trim()) return;

        router.post("/documents", {
            title,
        });

        setTitle("");
    };

    const filteredDocuments = documents.filter((doc) =>
        doc.title
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <>
            <Head title="Documents" />

            <div className="min-h-screen bg-slate-50 p-10">

                {/* Header */}
                <div className="flex justify-between items-center mb-10 border-b border-slate-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Documents
                        </h1>

                        <p className="text-indigo-500 font-medium mt-1">
                            Manage your collaborative files
                        </p>
                    </div>

                    <div className="flex items-center gap-4">

                        <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
                            {auth.user.name
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <span className="font-medium text-slate-700">
                            {auth.user.name}
                        </span>

                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="
                                px-4
                                py-2
                                rounded-xl
                                bg-indigo-50
                                text-indigo-700
                                border
                                border-indigo-100
                                hover:bg-indigo-100
                                transition
                            "
                        >
                            Logout
                        </Link>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex gap-4 mb-8">

                    <input
                        type="text"
                        placeholder="Search documents..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="
                            flex-1
                            border
                            border-slate-300
                            rounded-xl
                            px-4
                            py-3
                            outline-none
                            focus:ring-2
                            focus:ring-indigo-500
                        "
                    />

                    <input
                        type="text"
                        placeholder="Document title..."
                        value={title}
                        onChange={(e) =>
                            setTitle(
                                e.target.value
                            )
                        }
                        className="
                            w-80
                            border
                            border-slate-300
                            rounded-xl
                            px-4
                            py-3
                            outline-none
                            focus:ring-2
                            focus:ring-indigo-500
                        "
                    />

                    <button
                        onClick={
                            createDocument
                        }
                        className="
                            px-6
                            py-3
                            rounded-xl
                            bg-indigo-500
                            text-white
                            font-medium
                            hover:bg-indigo-600
                            transition
                        "
                    >
                        New
                    </button>
                </div>

                {/* Table */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">

                    <table className="w-full">

                        <thead className="bg-slate-100">
                            <tr>
                                <th className="text-left px-6 py-4 text-slate-700">
                                    Title
                                </th>

                                <th className="text-left px-6 py-4 text-slate-700">
                                    Created
                                </th>

                                <th className="text-right px-6 py-4 text-slate-700">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredDocuments.map(
                                (doc) => (
                                    <tr
                                        key={
                                            doc.id
                                        }
                                        className="
                                            border-t
                                            hover:bg-slate-50
                                            transition
                                        "
                                    >
                                        <td className="px-6 py-5 font-medium text-slate-800">
                                            {
                                                doc.title
                                            }
                                        </td>

                                        <td className="px-6 py-5 text-slate-500">
                                            {new Date(
                                                doc.created_at
                                            ).toLocaleDateString()}
                                        </td>

                                        <td className="px-6 py-5 text-right">

                                            <button
                                                onClick={() =>
                                                    router.visit(
                                                        `/documents/${doc.id}/edit`
                                                    )
                                                }
                                                className="
                                                    mr-2
                                                    px-4
                                                    py-2
                                                    rounded-xl
                                                    bg-indigo-500
                                                    text-white
                                                    hover:bg-indigo-600
                                                    transition
                                                "
                                            >
                                                Open
                                            </button>

                                            <button
                                                onClick={() =>
                                                    router.visit(
                                                        `/documents/${doc.id}/versions`
                                                    )
                                                }
                                                className="
                                                    px-4
                                                    py-2
                                                    rounded-xl
                                                    bg-indigo-50
                                                    text-indigo-700
                                                    border
                                                    border-indigo-100
                                                    hover:bg-indigo-100
                                                    transition
                                                "
                                            >
                                                History
                                            </button>

                                        </td>
                                    </tr>
                                )
                            )}

                            {filteredDocuments.length ===
                                0 && (
                                <tr>
                                    <td
                                        colSpan="3"
                                        className="
                                            text-center
                                            py-10
                                            text-slate-400
                                        "
                                    >
                                        No documents found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>
                </div>

            </div>
        </>
    );
}