"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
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
  Plus,
  Briefcase,
  DollarSign,
  Star,
  MessageSquare,
  Clock,
  TrendingUp,
  Users,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";
import { JobWithDetails, ProposalWithDetails } from "@/types";

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    completedJobs: 0,
    totalEarnings: 0,
    pendingProposals: 0,
    averageRating: 0,
  });
  const [recentJobs, setRecentJobs] = useState<JobWithDetails[]>([]);
  const [recentProposals, setRecentProposals] = useState<ProposalWithDetails[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.id) {
      fetchDashboardData();
    }
  }, [session]);

  const fetchDashboardData = async () => {
    try {
      const [jobsResponse, proposalsResponse, statsResponse] =
        await Promise.all([
          fetch("/api/jobs?userId=" + session?.user?.id),
          fetch("/api/proposals?userId=" + session?.user?.id),
          fetch("/api/dashboard/stats"),
        ]);

      if (jobsResponse.ok) {
        const jobs = await jobsResponse.json();
        setRecentJobs(jobs.slice(0, 5));
      }

      if (proposalsResponse.ok) {
        const proposals = await proposalsResponse.json();
        setRecentProposals(proposals.slice(0, 5));
      }

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setIsLoading(false);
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
              Please sign in to access your dashboard.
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

  const isClient = session.user.role === "CLIENT";
  const isDeveloper = session.user.role === "DEVELOPER";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-8 border-b border-slate-800">
        <Link href="/" className="flex items-center space-x-2">
          <Gamepad2 className="h-8 w-8 text-purple-400" />
          <span className="text-xl font-bold text-white">GameDevHub</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/profile">
            <Button
              variant="outline"
              className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            >
              Profile
            </Button>
          </Link>
          <Link href="/jobs/new">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Post Job
            </Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {session.user.name}!
          </h1>
          <p className="text-gray-300 text-lg">
            {isClient &&
              "Manage your projects and find developers for your gaming needs."}
            {isDeveloper &&
              "Find new opportunities and manage your ongoing projects."}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {isClient && (
            <>
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Total Jobs
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.totalJobs}
                      </p>
                    </div>
                    <Briefcase className="h-8 w-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Active Jobs
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.activeJobs}
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Completed
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.completedJobs}
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Proposals
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.pendingProposals}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-orange-400" />
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {isDeveloper && (
            <>
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Jobs Completed
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.completedJobs}
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Total Earnings
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {formatCurrency(stats.totalEarnings)}
                      </p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Average Rating
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.averageRating
                          ? stats.averageRating.toFixed(1)
                          : "0.0"}
                      </p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">
                        Active Proposals
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stats.pendingProposals}
                      </p>
                    </div>
                    <MessageSquare className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Jobs */}
          <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Briefcase className="mr-2 h-5 w-5" />
                {isClient ? "Your Recent Jobs" : "Recent Job Applications"}
              </CardTitle>
              <CardDescription className="text-gray-300">
                {isClient
                  ? "Latest jobs you've posted"
                  : "Your recent job applications"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-16 bg-slate-700 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
              ) : recentJobs.length > 0 ? (
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div
                      key={job.id}
                      className="border border-slate-700 rounded-lg p-4"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-white line-clamp-1">
                          {job.title}
                        </h4>
                        <Badge variant="gaming" className="text-xs">
                          {formatCurrency(job.budget)}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatRelativeTime(new Date(job.createdAt))}
                        </span>
                        <span className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {job._count.proposals} proposals
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Briefcase className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">
                    {isClient ? "No jobs posted yet" : "No applications yet"}
                  </p>
                  {isClient && (
                    <Link href="/jobs/new">
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Plus className="mr-2 h-4 w-4" />
                        Post Your First Job
                      </Button>
                    </Link>
                  )}
                  {isDeveloper && (
                    <Link href="/jobs">
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        Browse Jobs
                      </Button>
                    </Link>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription className="text-gray-300">
                Latest updates and notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-12 bg-slate-700 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 border border-slate-700 rounded-lg">
                    <div className="p-2 bg-blue-500/20 rounded-full">
                      <MessageSquare className="h-4 w-4 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">New message received</p>
                      <p className="text-xs text-gray-400">2 hours ago</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 border border-slate-700 rounded-lg">
                    <div className="p-2 bg-green-500/20 rounded-full">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        Job completed successfully
                      </p>
                      <p className="text-xs text-gray-400">1 day ago</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 border border-slate-700 rounded-lg">
                    <div className="p-2 bg-purple-500/20 rounded-full">
                      <Users className="h-4 w-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        New proposal received
                      </p>
                      <p className="text-xs text-gray-400">3 days ago</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
