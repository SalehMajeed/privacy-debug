"use client";

import React, { useEffect, useState } from "react";
import "@/app/globals.css";
import { Heart, MessageCircle, Bookmark, Volume2, VolumeOff } from "lucide-react";
import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";

type Post = {
  id: number;
  username: string;
  profilePic: string;
  videoUrl: string;
  caption: string;
  likes: number;
  comments: Array<{ user: string; text: string }>;
  type: string;
};

export default function RealPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [likedPosts, setLikedPosts] = useState<{ [key: number]: boolean }>({});
  const [saved, setSaved] = useState<{ [key: number]: boolean }>({});
  const [showFull, setShowFull] = useState<{ [key: number]: boolean }>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(3);
  const [videoStates, setVideoStates] = useState<{
    [key: number]: { isPlaying: boolean; isMuted: boolean };
  }>({});


  useEffect(() => {
    async function fetchReels() {
      const res = await fetch("/mokedata/db.json");
      const data = await res.json();
      setPosts(data);
    }
    fetchReels();
  }, []);

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = posts.slice(startIndex, startIndex + postsPerPage);

  const togglePlayPause = (id: number) => {
    const video = document.getElementById(`video-${id}`) as HTMLVideoElement;
    if (!video) return;
    video.paused ? video.play() : video.pause();
    setVideoStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], isPlaying: !video.paused },
    }));
  };

  const toggleMute = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const video = document.getElementById(`video-${id}`) as HTMLVideoElement;
    if (!video) return;
    video.muted = !video.muted;
    setVideoStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMuted: video.muted },
    }));
  };

  const toggleLike = (id: number) => setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleSave = (id: number) => setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleShow = (id: number) => setShowFull((prev) => ({ ...prev, [id]: !prev[id] }));

  const truncateText = (text: string, maxWords: number = 8) => {
    const words = text.split(" ");
    const shortText = words.slice(0, maxWords).join(" ");
    return {
      shortText: shortText + (words.length > maxWords ? "..." : ""),
      isTruncated: words.length > maxWords,
    };
  };

  return (
    <div className="flex flex-col items-center mt-8 text-white">
      {!posts.length ? (
        <div className="h-screen flex justify-center items-center text-gray-300">
          Loading reels...
        </div>
      ) : (
        <>
          {/* Grid Layout */}
          <div className="ml-auto my-2 mr-4">
            <Input type="text" placeholder="Search" />
          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:mx-2">
            {currentPosts.map((post) => {
              const videoState = videoStates[post.id] || { isPlaying: false, isMuted: false };
              const { shortText, isTruncated } = truncateText(post.caption);

              return (
                <div
                  key={post.id}
                  className="relative rounded-xl overflow-hidden bg-black shadow-lg"
                  onClick={() => togglePlayPause(post.id)}
                >
                  <video
                    id={`video-${post.id}`}
                    src={post.videoUrl}
                    className="w-[350px] h-[500px] object-cover"
                    muted={videoState.isMuted}
                    loop
                  />

                  {/* Mute Button */}
                  <div className="absolute top-4 right-4 flex flex-col gap-3">
                    <button
                      onClick={(e) => toggleMute(post.id, e)}
                      className="bg-black/50 p-2 rounded-full"
                    >
                      {videoState.isMuted ? <VolumeOff size={18} /> : <Volume2 size={18} />}
                    </button>
                  </div>

                  {/* Caption + Username */}
                  <div className="absolute bottom-4 left-4 max-w-[300px]">
                    <div className="flex items-center gap-2 mb-1">
                      <img
                        src={post.profilePic}
                        alt={post.username}
                        className="w-8 h-8 rounded-full"
                      />
                      <span className="font-semibold">{post.username}</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      {showFull[post.id] ? post.caption : shortText}
                      {isTruncated && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleShow(post.id);
                          }}
                          className="text-gray-400 ml-1 hover:text-white"
                        >
                          {showFull[post.id] ? "less" : "more"}
                        </button>
                      )}
                    </p>
                  </div>

                  {/* Actions */}
                  {/* <div className="absolute bottom-6 right-4 flex flex-col gap-5 text-white items-center">
                    <button onClick={() => toggleLike(post.id)}>
                      <Heart
                        size={22}
                        className={`${likedPosts[post.id] ? "text-red-500" : ""}`}
                        fill={likedPosts[post.id] ? "currentColor" : "none"}
                      />
                    </button>
                    <MessageCircle size={22} />
                    <button onClick={() => toggleSave(post.id)}>
                      <Bookmark
                        size={22}
                        className={`${saved[post.id] ? "fill-white" : "fill-none"}`}
                      />
                    </button>
                  </div> */}

                  {/* Actions */}
                  <div className="absolute bottom-6 right-4 flex flex-col gap-4 text-white items-center">
                    <button onClick={() => toggleLike(post.id)}>
                      <Heart
                        size={22}
                        className={`${likedPosts[post.id] ? "text-red-500" : ""}`}
                        fill={likedPosts[post.id] ? "currentColor" : "none"}
                      />
                    </button>
                    <MessageCircle size={22} />
                    <button onClick={() => toggleSave(post.id)}>
                      <Bookmark
                        size={22}
                        className={`${saved[post.id] ? "fill-white" : "fill-none"}`}
                      />
                    </button>

                    {/* New Buttons: Block, Delete, Report */}
                    <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-gray-700">
                      {/* Block Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Block @${post.username}?`)) {
                            alert(`Blocked @${post.username}`);
                            // API call: block user
                          }
                        }}
                        className="p-1.5 bg-red-600/20 hover:bg-red-600/40 rounded-full transition-all"
                        title="Block user"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
                        </svg>
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm("Delete this post?")) {
                            setPosts((prev) => prev.filter((p) => p.id !== post.id));
                            alert("Post deleted");
                            // API call: delete post
                          }
                        }}
                        className="p-1.5 bg-red-700/30 hover:bg-red-700/50 rounded-full transition-all"
                        title="Delete post"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18"></path>
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                        </svg>
                      </button>

                      {/* Report Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Report submitted for @${post.username}'s post.`);
                          // API call: report post
                        }}
                        className="p-1.5 bg-yellow-600/20 hover:bg-yellow-600/40 rounded-full transition-all"
                        title="Report post"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                          <line x1="12" y1="7" x2="12" y2="13"></line>
                          <line x1="12" y1="17" x2="12.01" y2="17"></line>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>



          {/* Pagination Controls */}
          <div className="flex flex-wrap ml-auto mr-2 items-center gap-6 mt-8">
            {/* Items per page selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="itemsPerPage" className="text-gray-300 text-sm">
                Items per page:
              </label>
              <select
                id="itemsPerPage"
                value={postsPerPage}
                onChange={(e) => {
                  setCurrentPage(1);
                  setPostsPerPage(Number(e.target.value));
                }}
                className="bg-gray-800 border border-gray-600 text-white text-sm rounded-md px-2 py-1 focus:ring-2 focus:ring-gray-500"
              >
                <option value="3">3</option>
                <option value="6">6</option>
                <option value="12">12</option>
                <option value="24">24</option>
              </select>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="p-2 bg-gray-700 rounded-md hover:bg-gray-600 disabled:opacity-50"
              >
                <IconChevronsLeft size={18} />
              </button>

              <button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                disabled={currentPage === 1}
                className="p-2 bg-gray-700 rounded-md hover:bg-gray-600 disabled:opacity-50"
              >
                <IconChevronLeft size={18} />
              </button>

              <span className="text-gray-200 text-sm font-medium">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                disabled={currentPage === totalPages}
                className="p-2 bg-gray-700 rounded-md hover:bg-gray-600 disabled:opacity-50"
              >
                <IconChevronRight size={18} />
              </button>

              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="p-2 bg-gray-700 rounded-md hover:bg-gray-600 disabled:opacity-50"
              >
                <IconChevronsRight size={18} />
              </button>
            </div>
          </div>

        </>
      )}
    </div>
  );
}
