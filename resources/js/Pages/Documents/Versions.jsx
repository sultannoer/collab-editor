import { Head, router } from "@inertiajs/react";

export default function Versions({
    document,
    versions,
}) {
    return (
        <>
            <Head title="Version History" />

            <div className="min-h-screen bg-slate-50 px-10 py-8">
                <div className="max-w-6xl mx-auto">

                    {/* Header */}
                    <div className="mb-10">
                        <button
                            onClick={() =>
                                router.visit(
                                    `/documents/${document.id}/edit`
                                )
                            }
                            className="
                                px-5
                                py-2.5
                                rounded-xl
                                bg-indigo-100
                                text-indigo-700
                                font-medium
                                hover:bg-indigo-200
                                transition
                                mb-6
                            "
                        >
                            ← Back to Editor
                        </button>

                        <h1 className="text-5xl font-bold text-slate-800">
                            {document.title}
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Document Version History
                        </p>

                        <p className="mt-3 text-indigo-600 font-medium">
                            Last edited by{" "}
                            {document.edited_by ||
                                "Nobody yet"}
                        </p>
                    </div>

                    {/* Versions */}
                    <div className="space-y-6">
                        {versions.map(
                            (
                                version,
                                index
                            ) => (
                                <div
                                    key={
                                        version.id
                                    }
                                    className="
                                        bg-white
                                        border
                                        border-slate-200
                                        rounded-2xl
                                        p-6
                                        shadow-sm
                                        hover:shadow-md
                                        transition
                                    "
                                >
                                    <div className="flex justify-between items-start mb-5">
                                        <div>
                                            <h3 className="text-xl font-semibold text-slate-800">
                                                Version
                                                {
                                                    versions.length -
                                                    index
                                                }
                                            </h3>

                                            <p className="text-sm text-slate-500 mt-1">
                                                {new Date(
                                                    version.created_at
                                                ).toLocaleString()}
                                            </p>
                                        </div>

                                        <span
                                            className="
                                                px-4
                                                py-1.5
                                                rounded-full
                                                bg-indigo-100
                                                text-indigo-700
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            Saved
                                        </span>
                                    </div>

                                    <div
                                        className="
                                            bg-slate-50
                                            border
                                            border-slate-100
                                            rounded-xl
                                            p-5
                                            text-slate-700
                                            leading-relaxed
                                            max-h-60
                                            overflow-auto
                                        "
                                    >
                                        {version.content
                                            ? version.content
                                                  .replace(
                                                      /<[^>]+>/g,
                                                      ""
                                                  )
                                                  .slice(
                                                      0,
                                                      500
                                                  )
                                            : "No content"}
                                    </div>
                                </div>
                            )
                        )}

                        {versions.length ===
                            0 && (
                            <div
                                className="
                                    bg-white
                                    border
                                    border-slate-200
                                    rounded-2xl
                                    p-12
                                    text-center
                                "
                            >
                                <h2 className="text-2xl font-semibold text-slate-800">
                                    No Versions Yet
                                </h2>

                                <p className="text-slate-500 mt-3">
                                    Start editing
                                    this document to
                                    create version
                                    history.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}