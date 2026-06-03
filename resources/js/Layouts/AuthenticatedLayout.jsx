import Dropdown from "@/Components/Dropdown";
import { usePage } from "@inertiajs/react";
import { useState } from "react";

export default function AuthenticatedLayout({
    header,
    children,
}) {
    const { auth } = usePage().props;

    const user = auth.user;

    const [showingNavigationDropdown] =
        useState(false);

    return (
        <div className="min-h-screen bg-slate-100">

            <nav className="bg-white border-b border-slate-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="h-20 flex items-center justify-between">

                        <div className="flex items-center gap-4">
                            <div
                                className="
                                    w-12
                                    h-12
                                    rounded-2xl
                                    bg-gradient-to-r
                                    from-blue-600
                                    to-indigo-600
                                    flex
                                    items-center
                                    justify-center
                                    text-white
                                    font-bold
                                    text-xl
                                "
                            >
                                D
                            </div>

                            <div>
                                <h1 className="font-bold text-xl text-slate-800">
                                    DocFlow
                                </h1>

                                <p className="text-xs text-slate-500">
                                    Real-Time Collaboration
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="text-right">
                                <p className="font-semibold text-slate-800">
                                    {user.name}
                                </p>

                                <p className="text-sm text-slate-500">
                                    {user.email}
                                </p>
                            </div>

                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button
                                        className="
                                            w-12
                                            h-12
                                            rounded-full
                                            bg-blue-600
                                            text-white
                                            font-bold
                                            text-lg
                                            hover:bg-blue-700
                                            transition
                                        "
                                    >
                                        {user.name
                                            .charAt(0)
                                            .toUpperCase()}
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link
                                        href={route(
                                            "profile.edit"
                                        )}
                                    >
                                        Profile
                                    </Dropdown.Link>

                                    <Dropdown.Link
                                        href={route(
                                            "logout"
                                        )}
                                        method="post"
                                        as="button"
                                    >
                                        Logout
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="py-6">
                    <div className="max-w-7xl mx-auto px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}