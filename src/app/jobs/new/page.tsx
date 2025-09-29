"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, ArrowLeft, Plus, X } from "lucide-react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

const commonTags = [
  "FiveM",
  "Minecraft",
  "Lua",
  "JavaScript",
  "TypeScript",
  "Unity",
  "C#",
  "Python",
  "Discord Bot",
  "Website",
  "Script",
  "Plugin",
  "Mod",
  "API",
  "Database",
  "Frontend",
  "Backend",
  "Mobile",
  "Game Design",
  "3D Modeling",
];

export default function NewJobPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    tags: [] as string[],
    deadline: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [customTag, setCustomTag] = useState("");
  const router = useRouter();
  const { data: session } = useSession();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          budget: parseFloat(formData.budget),
          tags: formData.tags,
          deadline: formData.deadline || null,
        }),
      });

      if (response.ok) {
        const job = await response.json();
        toast.success("Job posted successfully!");
        router.push(`/jobs/${job.id}`);
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to post job");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const addTag = (tag: string) => {
    if (!formData.tags.includes(tag)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tag],
      }));
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const addCustomTag = () => {
    if (customTag.trim() && !formData.tags.includes(customTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, customTag.trim()],
      }));
      setCustomTag("");
    }
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold text-white mb-2">
              Authentication Required
            </h2>
            <p className="text-gray-300 mb-4">Please sign in to post a job.</p>
            <Link href="/auth/signin">
              <Button className="bg-purple-600 hover:bg-purple-700">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-8 border-b border-slate-800">
        <Link href="/" className="flex items-center space-x-2">
          <Gamepad2 className="h-8 w-8 text-purple-400" />
          <span className="text-xl font-bold text-white">GameDevHub</span>
        </Link>
        <Link href="/jobs">
          <Button
            variant="outline"
            className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Button>
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">Post a New Job</h1>
          <p className="text-gray-300 text-lg">
            Describe your project and find the perfect developer for your gaming
            development needs.
          </p>
        </div>

        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Job Details</CardTitle>
            <CardDescription className="text-gray-300">
              Provide clear information about your project to attract the best
              developers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="title"
                  className="text-sm font-medium text-gray-300"
                >
                  Job Title *
                </label>
                <Input
                  id="title"
                  placeholder="e.g., FiveM Custom Script Development"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="description"
                  className="text-sm font-medium text-gray-300"
                >
                  Project Description *
                </label>
                <textarea
                  id="description"
                  placeholder="Describe your project in detail. Include requirements, features, timeline, and any specific technical needs..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full min-h-[120px] px-3 py-2 bg-slate-700 border border-slate-600 text-white placeholder:text-gray-400 rounded-md resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="budget"
                    className="text-sm font-medium text-gray-300"
                  >
                    Budget (USD) *
                  </label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="500"
                    value={formData.budget}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        budget: e.target.value,
                      }))
                    }
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                    required
                    min="1"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="deadline"
                    className="text-sm font-medium text-gray-300"
                  >
                    Deadline (Optional)
                  </label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        deadline: e.target.value,
                      }))
                    }
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-gray-300">
                  Skills & Technologies *
                </label>

                {/* Selected Tags */}
                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="gaming"
                        className="bg-purple-600 text-white flex items-center gap-1"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:bg-purple-700 rounded-full p-0.5"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Common Tags */}
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">Popular tags:</p>
                  <div className="flex flex-wrap gap-2">
                    {commonTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className={`cursor-pointer transition-colors ${
                          formData.tags.includes(tag)
                            ? "bg-purple-600 text-white border-purple-600"
                            : "bg-slate-700 border-slate-600 text-gray-300 hover:bg-slate-600"
                        }`}
                        onClick={() => addTag(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Custom Tag Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Add custom tag..."
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === "Enter" && (e.preventDefault(), addCustomTag())
                    }
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addCustomTag}
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                  disabled={isLoading || formData.tags.length === 0}
                >
                  {isLoading ? "Posting Job..." : "Post Job"}
                </Button>
                <Link href="/jobs">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
