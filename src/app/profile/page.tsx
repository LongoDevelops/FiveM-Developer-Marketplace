"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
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
import {
  Gamepad2,
  Edit,
  Save,
  X,
  Plus,
  Star,
  Briefcase,
  DollarSign,
  MapPin,
  Globe,
  Github,
  MessageSquare,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { UserWithProfile, PortfolioItem } from "@/types";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { data: session } = useSession();
  const [user, setUser] = useState<UserWithProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [newPortfolioItem, setNewPortfolioItem] = useState({
    title: "",
    description: "",
    imageUrl: "",
    projectUrl: "",
    tags: [] as string[],
  });
  const [showPortfolioForm, setShowPortfolioForm] = useState(false);

  useEffect(() => {
    if (session?.user?.id) {
      fetchUserProfile();
    }
  }, [session]);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch(`/api/profile/${session?.user?.id}`);
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setPortfolioItems(userData.portfolio || []);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    try {
      const response = await fetch(`/api/profile/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: user.name,
          bio: user.bio,
          skills: user.skills,
          hourlyRate: user.hourlyRate,
          fixedPriceRange: user.fixedPriceRange,
        }),
      });

      if (response.ok) {
        toast.success("Profile updated successfully!");
        setIsEditing(false);
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  const handleAddPortfolioItem = async () => {
    if (!user) return;

    try {
      const response = await fetch(`/api/profile/${user.id}/portfolio`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPortfolioItem),
      });

      if (response.ok) {
        const newItem = await response.json();
        setPortfolioItems([...portfolioItems, newItem]);
        setNewPortfolioItem({
          title: "",
          description: "",
          imageUrl: "",
          projectUrl: "",
          tags: [],
        });
        setShowPortfolioForm(false);
        toast.success("Portfolio item added!");
      } else {
        toast.error("Failed to add portfolio item");
      }
    } catch (error) {
      toast.error("An error occurred");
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
            <p className="text-gray-300 mb-4">
              Please sign in to view your profile.
            </p>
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-700 rounded w-1/3"></div>
            <div className="h-64 bg-slate-700 rounded"></div>
            <div className="h-32 bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const isDeveloper = user?.role === "DEVELOPER";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-8 border-b border-slate-800">
        <Link href="/" className="flex items-center space-x-2">
          <Gamepad2 className="h-8 w-8 text-purple-400" />
          <span className="text-xl font-bold text-white">GameDevHub</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/dashboard">
            <Button
              variant="outline"
              className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            >
              Dashboard
            </Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 mb-8">
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    {user?.name}
                  </h1>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="gaming" className="text-xs">
                      {user?.role}
                    </Badge>
                    {user?.verificationStatus === "VERIFIED" && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-green-500/20 border-green-500 text-green-400"
                      >
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      {user?.rating?.toFixed(1) || "0.0"}
                    </span>
                    <span className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-1" />
                      {user?.jobCountCompleted} jobs completed
                    </span>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isEditing ? (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </>
                )}
              </Button>
            </div>

            {/* Bio */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">About</h3>
              {isEditing ? (
                <textarea
                  value={user?.bio || ""}
                  onChange={(e) =>
                    setUser((prev) =>
                      prev ? { ...prev, bio: e.target.value } : null
                    )
                  }
                  placeholder="Tell us about yourself..."
                  className="w-full min-h-[100px] px-3 py-2 bg-slate-700 border border-slate-600 text-white placeholder:text-gray-400 rounded-md resize-none"
                />
              ) : (
                <p className="text-gray-300">
                  {user?.bio || "No bio available."}
                </p>
              )}
            </div>

            {/* Developer-specific fields */}
            {isDeveloper && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Skills
                  </h3>
                  {isEditing ? (
                    <Input
                      placeholder="Enter skills separated by commas"
                      value={user?.skills?.join(", ") || ""}
                      onChange={(e) =>
                        setUser((prev) =>
                          prev
                            ? {
                                ...prev,
                                skills: e.target.value
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : null
                        )
                      }
                      className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {user?.skills?.map((skill) => (
                        <Badge key={skill} variant="skill" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Rates
                  </h3>
                  <div className="space-y-2">
                    {isEditing ? (
                      <>
                        <Input
                          placeholder="Hourly rate (USD)"
                          type="number"
                          value={user?.hourlyRate || ""}
                          onChange={(e) =>
                            setUser((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    hourlyRate: e.target.value
                                      ? parseFloat(e.target.value)
                                      : null,
                                  }
                                : null
                            )
                          }
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                        />
                        <Input
                          placeholder="Fixed price range (e.g., $100-500)"
                          value={user?.fixedPriceRange || ""}
                          onChange={(e) =>
                            setUser((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    fixedPriceRange: e.target.value,
                                  }
                                : null
                            )
                          }
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                        />
                      </>
                    ) : (
                      <div className="text-gray-300">
                        {user?.hourlyRate && (
                          <p>Hourly: {formatCurrency(user.hourlyRate)}</p>
                        )}
                        {user?.fixedPriceRange && (
                          <p>Fixed: {user.fixedPriceRange}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Portfolio Section (Developers only) */}
        {isDeveloper && (
          <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">Portfolio</CardTitle>
                  <CardDescription className="text-gray-300">
                    Showcase your best work to attract clients
                  </CardDescription>
                </div>
                <Button
                  onClick={() => setShowPortfolioForm(!showPortfolioForm)}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Project
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Add Portfolio Form */}
              {showPortfolioForm && (
                <div className="mb-6 p-4 border border-slate-700 rounded-lg bg-slate-700/50">
                  <h4 className="text-lg font-semibold text-white mb-4">
                    Add New Project
                  </h4>
                  <div className="space-y-4">
                    <Input
                      placeholder="Project title"
                      value={newPortfolioItem.title}
                      onChange={(e) =>
                        setNewPortfolioItem((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="bg-slate-600 border-slate-500 text-white placeholder:text-gray-400"
                    />
                    <textarea
                      placeholder="Project description"
                      value={newPortfolioItem.description}
                      onChange={(e) =>
                        setNewPortfolioItem((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      className="w-full min-h-[80px] px-3 py-2 bg-slate-600 border border-slate-500 text-white placeholder:text-gray-400 rounded-md resize-none"
                    />
                    <Input
                      placeholder="Project URL"
                      value={newPortfolioItem.projectUrl}
                      onChange={(e) =>
                        setNewPortfolioItem((prev) => ({
                          ...prev,
                          projectUrl: e.target.value,
                        }))
                      }
                      className="bg-slate-600 border-slate-500 text-white placeholder:text-gray-400"
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={handleAddPortfolioItem}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        Add Project
                      </Button>
                      <Button
                        onClick={() => setShowPortfolioForm(false)}
                        variant="outline"
                        className="bg-slate-600 border-slate-500 text-white hover:bg-slate-500"
                      >
                        <X className="mr-2 h-4 w-4" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Portfolio Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {portfolioItems.map((item) => (
                  <div
                    key={item.id}
                    className="border border-slate-700 rounded-lg p-4 bg-slate-700/50"
                  >
                    <h4 className="font-semibold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-300 text-sm mb-3 line-clamp-3">
                      {item.description}
                    </p>
                    {item.projectUrl && (
                      <a
                        href={item.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-400 hover:text-purple-300 text-sm flex items-center"
                      >
                        <Globe className="h-4 w-4 mr-1" />
                        View Project
                      </a>
                    )}
                  </div>
                ))}
              </div>

              {portfolioItems.length === 0 && (
                <div className="text-center py-8">
                  <Briefcase className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">No portfolio items yet</p>
                  <Button
                    onClick={() => setShowPortfolioForm(true)}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Your First Project
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {isEditing && (
          <div className="mt-6 flex gap-4">
            <Button
              onClick={handleSaveProfile}
              className="bg-green-600 hover:bg-green-700"
            >
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
            <Button
              onClick={() => setIsEditing(false)}
              variant="outline"
              className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
