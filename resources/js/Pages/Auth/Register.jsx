import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Register() {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("register"), {
            onFinish: () =>
                reset(
                    "password",
                    "password_confirmation"
                ),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <form
                onSubmit={submit}
                className="space-y-5"
            >
                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Full Name
                    </label>

                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) =>
                            setData(
                                "name",
                                e.target.value
                            )
                        }
                        placeholder="Enter your full name"
                        className="
                            w-full
                            rounded-2xl
                            border
                            border-gray-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-200
                        "
                    />

                    {errors.name && (
                        <p className="mt-2 text-sm text-red-500">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Email
                    </label>

                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) =>
                            setData(
                                "email",
                                e.target.value
                            )
                        }
                        placeholder="Enter your email"
                        className="
                            w-full
                            rounded-2xl
                            border
                            border-gray-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-200
                        "
                    />

                    {errors.email && (
                        <p className="mt-2 text-sm text-red-500">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Password
                    </label>

                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) =>
                            setData(
                                "password",
                                e.target.value
                            )
                        }
                        placeholder="Create password"
                        className="
                            w-full
                            rounded-2xl
                            border
                            border-gray-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-200
                        "
                    />

                    {errors.password && (
                        <p className="mt-2 text-sm text-red-500">
                            {errors.password}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        value={
                            data.password_confirmation
                        }
                        onChange={(e) =>
                            setData(
                                "password_confirmation",
                                e.target.value
                            )
                        }
                        placeholder="Repeat password"
                        className="
                            w-full
                            rounded-2xl
                            border
                            border-gray-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-200
                        "
                    />

                    {errors.password_confirmation && (
                        <p className="mt-2 text-sm text-red-500">
                            {
                                errors.password_confirmation
                            }
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="
                        w-full
                        rounded-2xl
                        bg-gradient-to-r
                        from-blue-600
                        to-indigo-600
                        py-3
                        font-semibold
                        text-white
                        transition
                        hover:scale-[1.02]
                    "
                >
                    Create Account
                </button>

                <div className="text-center">
                    <Link
                        href={route("login")}
                        className="
                            text-blue-600
                            hover:underline
                        "
                    >
                        Already have an account?
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}