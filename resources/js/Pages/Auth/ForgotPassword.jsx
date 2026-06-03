import GuestLayout from "@/Layouts/GuestLayout";
import { Head, useForm } from "@inertiajs/react";

export default function ForgotPassword({ status }) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
    } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.email"));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                    Reset Password
                </h2>

                <p className="text-slate-500 text-sm mt-2">
                    Enter your email address and we'll send
                    you a password reset link.
                </p>
            </div>

            {status && (
                <div className="mb-4 rounded-xl bg-green-100 p-3 text-sm text-green-700">
                    {status}
                </div>
            )}

            <form
                onSubmit={submit}
                className="space-y-5"
            >
                <div>
                    <label className="mb-2 block font-medium text-slate-700">
                        Email Address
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
                            rounded-xl
                            border
                            border-slate-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-indigo-400
                            focus:ring-2
                            focus:ring-indigo-100
                        "
                    />

                    {errors.email && (
                        <p className="mt-2 text-sm text-red-500">
                            {errors.email}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="
                        w-full
                        rounded-xl
                        bg-indigo-500
                        py-3
                        font-semibold
                        text-white
                        transition
                        hover:bg-indigo-600
                    "
                >
                    {processing
                        ? "Sending..."
                        : "Send Reset Link"}
                </button>
            </form>
        </GuestLayout>
    );
}