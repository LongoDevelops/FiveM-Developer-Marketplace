import type { User, Job, Proposal, Message, Transaction, Review, PortfolioItem, DeveloperProfile } from '@prisma/client'

export type UserRole = 'CLIENT' | 'DEVELOPER' | 'ADMIN'
export type JobStatus = 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type ProposalStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
export type TransactionStatus = 'PENDING' | 'HELD' | 'RELEASED' | 'REFUNDED' | 'DISPUTED'
export type VerificationStatus = 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED'

export interface UserWithProfile extends User {
  developerProfile?: DeveloperProfile | null
  portfolio?: PortfolioItem[]
}

export interface JobWithDetails extends Job {
  client: User
  proposals: (Proposal & { dev: User })[]
  _count: {
    proposals: number
  }
}

export interface ProposalWithDetails extends Proposal {
  job: Job & { client: User }
  dev: User
}

export interface MessageWithDetails extends Message {
  sender: User
  receiver: User
}

export interface TransactionWithDetails extends Transaction {
  job: Job
  client: User
  dev: User
}

export interface ReviewWithDetails extends Review {
  giver: User
  receiver: User
  job: Job
}

export interface NotificationWithDetails {
  id: string
  title: string
  message: string
  type: string
  read: boolean
  createdAt: Date
}

export interface DashboardStats {
  totalJobs: number
  activeJobs: number
  completedJobs: number
  totalEarnings: number
  averageRating?: number
  pendingProposals: number
}

export { PortfolioItem };

export interface JobFilters {
  tags?: string[]
  budgetMin?: number
  budgetMax?: number
  status?: JobStatus
  sortBy?: 'createdAt' | 'budget' | 'deadline'
  sortOrder?: 'asc' | 'desc'
}

export interface DeveloperFilters {
  skills?: string[]
  ratingMin?: number
  hourlyRateMax?: number
  verified?: boolean
  sortBy?: 'rating' | 'hourlyRate' | 'jobCountCompleted'
  sortOrder?: 'asc' | 'desc'
}
