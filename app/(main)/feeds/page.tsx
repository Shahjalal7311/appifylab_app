'use client';

import { useState, useEffect } from 'react';
import DarkModeToggle from './components/DarkModeToggle';
import NavBar from './components/NavBar';
import MobileNav from './components/MobileNav';
import LeftSidebar from './components/LeftSidebar';
import StoriesSection from './components/StoriesSection';
import CreatePost from './components/CreatePost';
import TimelinePost from './components/TimelinePost';
import RightSidebar from './components/RightSidebar';
import type { Post, PostsResponse } from '@/types';

export default function FeedsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/posts', {
          headers: {
            Accept: 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });
        const data: PostsResponse = await res.json();
        setPosts(data.data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  function handlePostCreated(post: Post) {
    setPosts(prev => [post, ...prev]);
  }

  return (
    <div className={`_layout _layout_main_wrapper${darkMode ? ' _dark_mode' : ''}`}>
      <DarkModeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />

      <div className="_main_layout">
        <NavBar />
        <MobileNav />

        <div className="container _custom_container">
          <div className="_layout_inner_wrap">
            <div className="row">

              {/* Left Sidebar */}
              <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                <LeftSidebar />
              </div>

              {/* Center Feed */}
              <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                <div className="_layout_middle_wrap">
                  <div className="_layout_middle_inner">
                    <StoriesSection />
                    <CreatePost onPostCreated={handlePostCreated} />
                    {loading ? (
                      <p style={{ textAlign: 'center', padding: '24px' }}>Loading posts...</p>
                    ) : posts.length === 0 ? (
                      <p style={{ textAlign: 'center', padding: '24px' }}>No posts yet.</p>
                    ) : (
                      posts.map(post => (
                        <TimelinePost key={post.id} post={post} />
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                <RightSidebar />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
