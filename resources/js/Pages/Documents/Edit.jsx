import { Head, router, usePage } from "@inertiajs/react";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ReactQuill from "react-quill";

import "react-quill/dist/quill.snow.css";

export default function Edit({ document }) {
    const { auth } = usePage().props;

    const [content, setContent] = useState(
        document.content || ""
    );

    const [saving, setSaving] =
        useState(false);

    const [remoteMouse, setRemoteMouse] =
        useState(null);

    const [typingUser, setTypingUser] =
        useState(null);

    const [editingUser, setEditingUser] =
        useState(null);

    const [onlineUsers, setOnlineUsers] =
        useState([]);

    const channelRef = useRef(null);

    const remoteUpdate =
        useRef(false);

    const saveTimer =
        useRef(null);

    useEffect(() => {
        const channel =
            window.Echo.join(
                `document.${document.id}`
            );

        channelRef.current =
            channel;

        channel.here((users) => {
            setOnlineUsers(users);
        });

        channel.joining((user) => {
            setOnlineUsers((prev) => [
                ...prev,
                user,
            ]);
        });

        channel.leaving((user) => {
            setOnlineUsers((prev) =>
                prev.filter(
                    (u) =>
                        u.id !== user.id
                )
            );
        });

        channel.listenForWhisper(
            "typing",
            (event) => {
                remoteUpdate.current =
                    true;

                setContent(
                    event.content || ""
                );
            }
        );

        channel.listenForWhisper(
            "typing-status",
            (event) => {
                setTypingUser(
                    event.name
                );

                setTimeout(() => {
                    setTypingUser(
                        null
                    );
                }, 2000);
            }
        );

        channel.listenForWhisper(
            "editing-user",
            (event) => {
                setEditingUser(
                    event.name
                );
            }
        );

        channel.listenForWhisper(
            "mouse",
            (event) => {
                setRemoteMouse(
                    event
                );
            }
        );

        return () => {
            window.Echo.leave(
                `document.${document.id}`
            );
        };
    }, [document.id]);

    const sendMousePosition =
        (e) => {
            channelRef.current?.whisper(
                "mouse",
                {
                    x: e.clientX,
                    y: e.clientY,
                    name:
                        auth.user.name,
                }
            );
        };

    const handleChange = (
        value,
        delta,
        source
    ) => {
        setContent(value);

        if (
            remoteUpdate.current
        ) {
            remoteUpdate.current =
                false;
            return;
        }

        if (
            source !== "user"
        )
            return;

        channelRef.current?.whisper(
            "typing",
            {
                content: value,
            }
        );

        channelRef.current?.whisper(
            "typing-status",
            {
                name:
                    auth.user.name,
            }
        );

        channelRef.current?.whisper(
            "editing-user",
            {
                name:
                    auth.user.name,
            }
        );

        clearTimeout(
            saveTimer.current
        );

        saveTimer.current =
            setTimeout(() => {
                saveDocument(
                    value
                );
            }, 2000);
    };

    const saveDocument =
        async (
            latestContent
        ) => {
            try {
                setSaving(true);

                await axios.put(
                    `/documents/${document.id}`,
                    {
                        content:
                            latestContent,
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                setSaving(false);
            }
        };

    return (
        <>
            <Head
                title={
                    document.title
                }
            />

            <div
                className="
                    min-h-screen
                    bg-slate-50
                    px-10
                    py-8
                "
                onMouseMove={
                    sendMousePosition
                }
            >
                <div className="max-w-7xl mx-auto">

                    <div className="mb-10">
                        <h1 className="text-4xl font-bold text-slate-800">
                            {document.title}
                        </h1>

                        <p className="mt-2 text-lg font-medium text-indigo-500">
                            Collaborative Document Editor
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Edited by{" "}
                            {document.edited_by ||
                                "Nobody yet"}
                        </p>

                        <div className="flex items-center gap-3 mt-6">
                            <button
                                onClick={() =>
                                    router.visit(
                                        "/documents"
                                    )
                                }
                                className="
                                    px-5
                                    py-2.5
                                    rounded-xl
                                    bg-indigo-50
                                    text-indigo-700
                                    border
                                    border-indigo-100
                                    hover:bg-indigo-100
                                    transition
                                    font-medium
                                "
                            >
                                ← Back
                            </button>

                            <button
                                onClick={() =>
                                    router.visit(
                                        `/documents/${document.id}/versions`
                                    )
                                }
                                className="
                                    px-5
                                    py-2.5
                                    rounded-xl
                                    bg-indigo-500
                                    text-white
                                    hover:bg-indigo-600
                                    transition
                                    font-medium
                                "
                            >
                                Version History
                            </button>

                            <div className="ml-auto">
                                <span
                                    className="
                                        px-4
                                        py-2
                                        rounded-full
                                        bg-indigo-50
                                        text-indigo-600
                                        text-sm
                                        font-medium
                                    "
                                >
                                    {saving
                                        ? "Saving..."
                                        : "✓ Saved"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2 mb-5">
                        {onlineUsers.map(
                            (user) => (
                                <div
                                    key={
                                        user.id
                                    }
                                    className="
                                        w-10
                                        h-10
                                        rounded-full
                                        bg-indigo-500
                                        text-white
                                        flex
                                        items-center
                                        justify-center
                                        font-bold
                                    "
                                    title={
                                        user.name
                                    }
                                >
                                    {user.name
                                        ?.charAt(
                                            0
                                        )
                                        .toUpperCase()}
                                </div>
                            )
                        )}
                    </div>

                    {typingUser && (
                        <div
                            className="
                                mb-4
                                inline-block
                                bg-indigo-50
                                text-indigo-700
                                px-4
                                py-2
                                rounded-xl
                            "
                        >
                            ✍ {typingUser} is
                            typing...
                        </div>
                    )}

                    <div
                        className="
                            bg-white
                            rounded-2xl
                            shadow-md
                            overflow-hidden
                        "
                    >
                        <ReactQuill
                            theme="snow"
                            value={
                                content
                            }
                            onChange={
                                handleChange
                            }
                        />
                    </div>

                    {editingUser && (
                        <div
                            className="
                                fixed
                                bottom-5
                                right-5
                                bg-indigo-600
                                text-white
                                px-4
                                py-2
                                rounded-xl
                                shadow-lg
                            "
                        >
                            ✏️ {editingUser}
                            sedang mengedit
                        </div>
                    )}

                    {remoteMouse && (
                        <div
                            className="
                                fixed
                                z-50
                                pointer-events-none
                            "
                            style={{
                                left:
                                    remoteMouse.x,
                                top:
                                    remoteMouse.y,
                            }}
                        >
                            <div className="text-xl">
                                ➤
                            </div>

                            <div
                                className="
                                    bg-indigo-600
                                    text-white
                                    text-xs
                                    px-2
                                    py-1
                                    rounded
                                "
                            >
                                {
                                    remoteMouse.name
                                }
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}