import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div
            className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-gradient-to-br
                from-blue-500
                via-indigo-500
                to-purple-600
                p-6
            "
        >
            <div
                className="
                    w-full
                    max-w-md
                    bg-white
                    rounded-3xl
                    shadow-2xl
                    p-8
                "
            >
                <div className="text-center mb-8">
                    <Link href="/">
                        <h1 className="text-4xl font-bold text-gray-800">
                            CollabDocs
                        </h1>
                    </Link>

                    <p className="text-gray-500 mt-2 text-sm">
                        Real-Time Collaborative Document Editor
                    </p>
                </div>

                {children}
            </div>
        </div>
    );
}