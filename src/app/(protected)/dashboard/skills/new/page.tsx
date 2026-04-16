"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewSkillPage() {
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setLoading(true);

      const res = await fetch("/api/skills", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          level,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data.message || "Failed to create skill");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Create skill error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">Add New Skill</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Skill name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-lg border p-3"
        />

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="w-full rounded-lg border p-3"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg border p-3 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Skill"}
        </button>
      </form>
    </main>
  );
}
