import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />

            {status && (
                <div className="mb-4 rounded-xl bg-green-100 p-3 text-sm text-green-700">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Email
                    </label>

                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) =>
                            setData("email", e.target.value)
                        }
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
                        placeholder="Enter your email"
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
                            setData("password", e.target.value)
                        }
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
                        placeholder="Enter your password"
                    />

                    {errors.password && (
                        <p className="mt-2 text-sm text-red-500">
                            {errors.password}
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
                    Sign In
                </button>

                <div className="text-center">
                    <Link
                        href={route("register")}
                        className="text-blue-600 hover:underline"
                    >
                        Create new account
                    </Link>
                </div>

                {canResetPassword && (
                    <div className="text-center">
                        <Link
                            href={route("password.request")}
                            className="
                                text-sm
                                text-gray-500
                                hover:text-gray-700
                            "
                        >
                            Forgot Password?
                        </Link>
                    </div>
                )}
            </form>
        </GuestLayout>
    );
}