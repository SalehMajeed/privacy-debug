"use client"

import * as React from "react"
import {
  IconEye,
  IconEyeOff,
  IconTrash,
  IconCalendar,
  IconFileText,
  IconUser,
  IconSearch,
  IconDotsVertical,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconPlayerPlay,
  IconVolume2,
  IconHeart,
  IconMessageCircle,
  IconBookmark,
  IconX,
} from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useDebounce } from "use-debounce"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// ====================
// TYPES
// ====================
interface Post {
  id: string
  title: string
  content: string
  imageUrl: string | null
  videoUrl: string | null
  createdAt: string
  updatedAt: string
  isBlocked: boolean
  userId: string
  type: 'image' | 'video' | 'text'
}

interface UserProfile {
  id: string
  name: string
  bio: string
  ProfilePicture: string
  paid: boolean
  star: number
  url: string
  user_id: string
}

interface User {
  id: string
  username: string
  email: string
  phone_no: string
  role: string
  userProfile: UserProfile
  posts: Post[]
}

// ====================
// DUMMY DATA WITH VIDEOS
// ====================
const dummyUsersWithPosts: User[] = [
  {
    id: "1",
    username: "john_doe",
    email: "john@example.com",
    phone_no: "+1234567890",
    role: "user",
    userProfile: {
      id: "p1",
      name: "John Doe",
      bio: "Full-stack developer | React, Node.js, TypeScript | Open source contributor",
      ProfilePicture: "",
      paid: true,
      star: 4.8,
      url: "johndoe",
      user_id: "1"
    },
    posts: [
      {
        id: "post1",
        title: "Building Scalable APIs with Node.js",
        content: "Learn how to create performant and maintainable REST APIs using Express and best practices...",
        imageUrl: null,
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        createdAt: "2024-01-15T10:30:00Z",
        updatedAt: "2024-01-15T10:30:00Z",
        isBlocked: false,
        userId: "1",
        type: 'video'
      },
      {
        id: "post2",
        title: "React 19: What's New?",
        content: "Deep dive into the latest features of React 19 including Server Components, Actions, and more...",
        imageUrl: null,
        videoUrl: null,
        createdAt: "2024-01-20T14:20:00Z",
        updatedAt: "2024-01-20T14:20:00Z",
        isBlocked: false,
        userId: "1",
        type: 'text'
      },
      {
        id: "post15",
        title: "TypeScript Best Practices",
        content: "Advanced TypeScript patterns and techniques for better code quality...",
        imageUrl: null,
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        createdAt: "2024-01-25T16:45:00Z",
        updatedAt: "2024-01-25T16:45:00Z",
        isBlocked: false,
        userId: "1",
        type: 'video'
      },
      {
        id: "post16",
        title: "Database Optimization Techniques",
        content: "How to optimize your database queries and improve application performance...",
        imageUrl: null,
        videoUrl: null,
        createdAt: "2024-01-28T11:20:00Z",
        updatedAt: "2024-01-28T11:20:00Z",
        isBlocked: false,
        userId: "1",
        type: 'text'
      },
      {
        id: "post58",
        title: "React Performance Optimization",
        content: "Deep dive into React performance optimization techniques...",
        imageUrl: null,
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        createdAt: "2024-01-20T14:20:00Z",
        updatedAt: "2024-01-20T14:20:00Z",
        isBlocked: false,
        userId: "1",
        type: 'video'
      },
    ]
  },
  {
    id: "2",
    username: "jane_smith",
    email: "jane@example.com",
    phone_no: "+0987654321",
    role: "user",
    userProfile: {
      id: "p2",
      name: "Jane Smith",
      bio: "Digital marketer | SEO expert | Helping brands grow online",
      ProfilePicture: "",
      paid: false,
      star: 4.2,
      url: "janesmith",
      user_id: "2"
    },
    posts: [
      {
        id: "post3",
        title: "2024 Digital Marketing Trends",
        content: "The future of marketing is here. AI, personalization, and zero-party data will dominate...",
        imageUrl: null,
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        createdAt: "2024-01-18T09:15:00Z",
        updatedAt: "2024-01-18T09:15:00Z",
        isBlocked: true,
        userId: "2",
        type: 'video'
      },
      {
        id: "post17",
        title: "Social Media Strategy Guide",
        content: "Complete guide to building an effective social media marketing strategy...",
        imageUrl: null,
        videoUrl: null,
        createdAt: "2024-01-22T14:30:00Z",
        updatedAt: "2024-01-22T14:30:00Z",
        isBlocked: false,
        userId: "2",
        type: 'text'
      }
    ]
  },
  {
    id: "3",
    username: "mike_johnson",
    email: "mike@example.com",
    phone_no: "+1122334455",
    role: "user",
    userProfile: {
      id: "p3",
      name: "Mike Johnson",
      bio: "Travel photographer | Capturing moments around the world",
      ProfilePicture: "",
      paid: true,
      star: 4.9,
      url: "mikejohnson",
      user_id: "3"
    },
    posts: [
      {
        id: "post4",
        title: "Sunrise in Santorini",
        content: "One of the most magical moments I've ever captured. The light, the colors, the silence...",
        imageUrl: null,
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        createdAt: "2024-01-22T05:45:00Z",
        updatedAt: "2024-01-22T05:45:00Z",
        isBlocked: false,
        userId: "3",
        type: 'video'
      },
      {
        id: "post5",
        title: "Street Photography Tips",
        content: "How to blend in, anticipate moments, and tell stories through your lens...",
        imageUrl: null,
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        createdAt: "2024-01-25T11:20:00Z",
        updatedAt: "2024-01-25T11:20:00Z",
        isBlocked: false,
        userId: "3",
        type: 'video'
      },
      {
        id: "post6",
        title: "Gear Review: Sony A7IV",
        content: "After 6 months of heavy use, here's my honest take on Sony's latest hybrid camera...",
        imageUrl: null,
        videoUrl: null,
        createdAt: "2024-01-28T13:10:00Z",
        updatedAt: "2024-01-28T13:10:00Z",
        isBlocked: false,
        userId: "3",
        type: 'text'
      },
    ]
  },
]


const PostView: React.FC<{
  post: Post
  user: User
  isOpen: boolean
  onClose: () => void
}> = ({ post, user, isOpen, onClose }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = React.useState(true)

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(!isMuted)
    }
  }

  React.useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause()
    }
  }, [isOpen])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md w-full max-h-[90vh] p-0 bg-black border-0">
        <div className="relative">
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 h-8 w-8 z-10 text-white bg-black/50 rounded-full"
          >
            <IconX className="h-4 w-4" />
          </Button>

          {/* Video Content */}
          {post.videoUrl ? (
            <div className="relative">
              <video
                ref={videoRef}
                src={post.videoUrl}
                className="w-full h-[80vh] object-cover bg-black"
                muted={isMuted}
                loop
                playsInline
                autoPlay
              />

              {/* User Info Overlay */}
              <div className="absolute flex items-center gap-3 bottom-20 left-4 z-20">
                <Avatar className="h-8 w-8 border-2 border-white">
                  <AvatarImage src={user.userProfile.ProfilePicture} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {user.userProfile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="text-white font-semibold text-sm">@{user.username}</div>
              </div>

              {/* Caption */}
              <div className="absolute w-full bottom-14 left-4 text-white text-sm z-20 pr-8">
                {post.content}
              </div>

              {/* Volume Button */}
              <button 
                onClick={toggleMute}
                className="absolute top-4 left-4 text-white bg-black/60 rounded-full p-2 backdrop-blur-sm z-20"
              >
                <IconVolume2 size={18} />
              </button>

              {/* Action Buttons */}
              <div className="absolute flex flex-col items-center right-4 bottom-28 gap-6 z-20">
                <button className="text-white hover:text-red-500 transition">
                  <IconHeart size={24} />
                </button>

                <button className="text-white hover:text-blue-400 transition">
                  <IconMessageCircle size={24} />
                </button>

                <button className="text-white hover:text-yellow-300 transition">
                  <IconBookmark size={24} />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-80 bg-gray-900 text-white p-6">
              <IconFileText className="h-16 w-16 mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">{post.title}</p>
              <p className="text-center text-gray-300">{post.content}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

// ====================
// CUSTOM HOOKS
// ====================
function useDebouncedSearch(delay = 300) {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [debouncedSearchTerm] = useDebounce(searchTerm, delay)
  return { searchTerm, setSearchTerm, debouncedSearchTerm }
}

function usePostActions(users: User[], setUsers: React.Dispatch<React.SetStateAction<User[]>>) {
  const togglePostBlock = (postId: string) => {
    setUsers(prev => prev.map(user => ({
      ...user,
      posts: user.posts.map(post =>
        post.id === postId ? { ...post, isBlocked: !post.isBlocked } : post
      )
    })))
  }

  const deletePost = (postId: string) => {
    setUsers(prev => prev.map(user => ({
      ...user,
      posts: user.posts.filter(post => post.id !== postId)
    })))
  }

  return { togglePostBlock, deletePost }
}

function usePagination<T>(items: T[], itemsPerPage: number) {
  const [currentPage, setCurrentPage] = React.useState(1)
  
  const totalPages = Math.ceil(items.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = items.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const goToFirstPage = () => {
    setCurrentPage(1)
  }

  const goToLastPage = () => {
    setCurrentPage(totalPages)
  }

  React.useEffect(() => {
    setCurrentPage(1)
  }, [items.length])

  return {
    currentItems,
    currentPage,
    totalPages,
    itemsPerPage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    totalItems: items.length,
    startIndex: startIndex + 1,
    endIndex: Math.min(endIndex, items.length)
  }
}


const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const PostRow: React.FC<{
  post: Post
  user: User
  onToggleBlock: () => void
  onDelete: () => void
  onViewPost: () => void
}> = ({ post, user, onToggleBlock, onDelete, onViewPost }) => (
  <TableRow>
    <TableCell>
      <div className="max-w-[300px]">
        <div className="flex items-center gap-2">
          <p className="font-medium truncate">{post.title}</p>
          {/* {post.type === 'video' && (
            <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
              VIDEO
            </Badge>
          )} */}
        </div>
        <p className="text-sm text-muted-foreground truncate">{post.content}</p>
      </div>
    </TableCell>
    <TableCell>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <IconCalendar className="h-4 w-4" />
        {formatDate(post.createdAt)}
      </div>
    </TableCell>
    <TableCell>
      <Badge
        variant={post.isBlocked ? "destructive" : "default"}
        className="flex items-center gap-1 w-20 justify-center"
      >
        {post.isBlocked ? (
          <>
            <IconEyeOff className="h-3 w-3" /> Blocked
          </>
        ) : (
          <>
            <IconEye className="h-3 w-3" /> Active
          </>
        )}
      </Badge>
    </TableCell>
    <TableCell>
      <Button
        variant="outline"
        size="sm"
        onClick={onViewPost}
        className="w-20 bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800"
      >
        <IconPlayerPlay className="h-4 w-4 mr-1" />
        View
      </Button>
    </TableCell>
    <TableCell>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <IconDotsVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onViewPost}>
            <IconPlayerPlay className="h-4 w-4 mr-2" />
            View Post
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onToggleBlock}>
            {post.isBlocked ? (
              <>
                <IconEye className="h-4 w-4 mr-2" /> Unblock Post
              </>
            ) : (
              <>
                <IconEyeOff className="h-4 w-4 mr-2" /> Block Post
              </>
            )}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive" onClick={onDelete}>
            <IconTrash className="h-4 w-4 mr-2" /> Delete Post
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </TableCell>
  </TableRow>
)

const PaginationControls: React.FC<{
  currentPage: number
  totalPages: number
  itemsPerPage: number
  totalItems: number
  startIndex: number
  endIndex: number
  onPageChange: (page: number) => void
  onNextPage: () => void
  onPreviousPage: () => void
  onFirstPage: () => void
  onLastPage: () => void
  hasNextPage: boolean
  hasPreviousPage: boolean
  onItemsPerPageChange: (value: number) => void
}> = ({
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
  onNextPage,
  onPreviousPage,
  onFirstPage,
  onLastPage,
  hasNextPage,
  hasPreviousPage,
  onItemsPerPageChange
}) => (
  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 p-4 bg-muted/30 rounded-lg">
    <div className="text-sm text-muted-foreground">
      Showing {startIndex} to {endIndex} of {totalItems} posts
    </div>
    
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Show:</span>
        <Select
          value={itemsPerPage.toString()}
          onValueChange={(value) => onItemsPerPageChange(Number(value))}
        >
          <SelectTrigger className="w-20 h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5</SelectItem>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          onClick={onFirstPage}
          disabled={!hasPreviousPage}
          className="h-8 w-8"
        >
          <IconChevronsLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onPreviousPage}
          disabled={!hasPreviousPage}
          className="h-8 w-8"
        >
          <IconChevronLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center gap-1 mx-2">
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
        </div>
        
        <Button
          variant="outline"
          size="icon"
          onClick={onNextPage}
          disabled={!hasNextPage}
          className="h-8 w-8"
        >
          <IconChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onLastPage}
          disabled={!hasNextPage}
          className="h-8 w-8"
        >
          <IconChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  </div>
)

// ====================
// MAIN COMPONENT
// ====================
export function UserPostsAdmin() {
  const [users, setUsers] = React.useState<User[]>(dummyUsersWithPosts)
  const [selectedUserId, setSelectedUserId] = React.useState<string | null>("1")
  const [itemsPerPage, setItemsPerPage] = React.useState(5)
  const [selectedPost, setSelectedPost] = React.useState<{
    post: Post
    user: User
  } | null>(null)
  
  const { searchTerm, setSearchTerm, debouncedSearchTerm } = useDebouncedSearch()
  const { togglePostBlock, deletePost } = usePostActions(users, setUsers)

  const filteredUsers = React.useMemo(() => {
    return users.filter(user =>
      user.userProfile.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    )
  }, [users, debouncedSearchTerm])

  const selectedUser = users.find(user => user.id === selectedUserId)
  const userPosts = selectedUser?.posts || []

  const pagination = usePagination(userPosts, itemsPerPage)

  const handleViewPost = (post: Post) => {
    if (selectedUser) {
      setSelectedPost({ post, user: selectedUser })
    }
  }

  const closePostView = () => {
    setSelectedPost(null)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Post View Modal */}
      {selectedPost && (
        <PostView
          post={selectedPost.post}
          user={selectedPost.user}
          isOpen={!!selectedPost}
          onClose={closePostView}
        />
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">User Posts Management</h1>
          <p className="text-muted-foreground">Manage and monitor user posts including videos</p>
        </div>

        <div className="relative w-full sm:w-64">
          <IconSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

        {/* Posts Section */}
        <div className="lg:col-span-3 space-y-6">
          {selectedUser ? (
            <>
              {/* User Info */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={selectedUser.userProfile.ProfilePicture} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {selectedUser.userProfile.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle>{selectedUser.userProfile.name}</CardTitle>
                        <CardDescription>
                          @{selectedUser.username} • {selectedUser.posts.length} posts
                          {' '}
                          <Badge variant="outline" className="ml-2">
                            {selectedUser.posts.filter(p => p.type === 'video').length} videos
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={selectedUser.userProfile.paid ? "default" : "secondary"}>
                        {selectedUser.userProfile.paid ? "Premium" : "Free"}
                      </Badge>
                      <Badge variant="outline">⭐ {selectedUser.userProfile.star}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{selectedUser.userProfile.bio}</p>
                </CardContent>
              </Card>

              {/* Posts Table */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <IconFileText className="h-5 w-5" />
                    Posts ({selectedUser.posts.length})
                    <Badge variant="secondary" className="ml-2">
                      {selectedUser.posts.filter(p => p.type === 'video').length} Videos
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {pagination.currentItems.length > 0 ? (
                    <>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>View</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {pagination.currentItems.map((post) => (
                            <PostRow
                              key={post.id}
                              post={post}
                              user={selectedUser}
                              onToggleBlock={() => togglePostBlock(post.id)}
                              onDelete={() => deletePost(post.id)}
                              onViewPost={() => handleViewPost(post)}
                            />
                          ))}
                        </TableBody>
                      </Table>

                      {/* Pagination Controls */}
                      <PaginationControls
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        itemsPerPage={itemsPerPage}
                        totalItems={pagination.totalItems}
                        startIndex={pagination.startIndex}
                        endIndex={pagination.endIndex}
                        onPageChange={pagination.goToPage}
                        onNextPage={pagination.goToNextPage}
                        onPreviousPage={pagination.goToPreviousPage}
                        onFirstPage={pagination.goToFirstPage}
                        onLastPage={pagination.goToLastPage}
                        hasNextPage={pagination.hasNextPage}
                        hasPreviousPage={pagination.hasPreviousPage}
                        onItemsPerPageChange={setItemsPerPage}
                      />
                    </>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <IconFileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No posts found for this user.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <IconUser className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Select a User</h3>
                <p className="text-muted-foreground text-center max-w-sm">
                  Choose a user from the list to view and manage their posts and videos
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
  )
}