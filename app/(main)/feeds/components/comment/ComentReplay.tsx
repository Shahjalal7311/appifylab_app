'use client';

import { useState } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import updateLocale from 'dayjs/plugin/updateLocale';
import { api } from '@/lib/api';
import type { Comment } from '@/types';

dayjs.extend(relativeTime);
dayjs.extend(updateLocale);

const ReplyItem = ({ reply }: { reply: Comment }) => {
  const [liked, setLiked] = useState(reply.is_liked);
  const [likesCount, setLikesCount] = useState(reply.likes_count);

  async function toggleLike() {
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikesCount(c => wasLiked ? c - 1 : c + 1);
    try {
      await api.post(`/comments/${reply.id}/like`, {});
    } catch {
      setLiked(wasLiked);
      setLikesCount(c => wasLiked ? c + 1 : c - 1);
    }
  }

  return (
    <div className="_comment_main" style={{ marginBottom: 8 }}>
      <div className="_comment_image">
        <img src="/images/txt_img.png" alt="" className="_comment_img1" />
      </div>
      <div className="_comment_area">
        <div className="_comment_details" style={{ marginBottom: '15px', }}>
          <div className="_comment_name">
            <h4 className="_comment_name_title" style={{ fontSize: 13 }}>
              {reply.author.first_name} {reply.author.last_name}
            </h4>
          </div>
          <div className="_comment_status">
            <p className="_comment_status_text"><span>{reply.body}</span></p>
          </div>
          <div className="_total_reactions">
            <div className="_total_react">
              <span className="_reaction_like">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                </svg>
              </span>
              <span className="_reaction_heart">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </span>
            </div>
            <span className="_total">{likesCount}</span>
          </div>
        </div>
        <div className="_comment_reply">
          <ul className="_comment_reply_list">
            <li>
              <span
                onClick={toggleLike}
                style={{ cursor: 'pointer', fontWeight: liked ? 700 : 400, color: liked ? '#4f46e5' : undefined }}
              >Like.</span>
            </li>
            <li><span className="_time_link">.{dayjs(reply.created_at).fromNow(true)}</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ReplyItem;