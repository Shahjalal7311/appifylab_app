'use client';

import { useState, useRef } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import updateLocale from 'dayjs/plugin/updateLocale';
import { api } from '@/lib/api';
import type { Comment } from '@/types';

dayjs.extend(relativeTime);
dayjs.extend(updateLocale);

import ReplyItem from './ComentReplay';

const CommentItem = ({ comment }: { comment: Comment }) => {
  const [liked, setLiked] = useState(comment.is_liked);
  const [likesCount, setLikesCount] = useState(comment.likes_count);
  const [showReply, setShowReply] = useState(false);
  const [replyBody, setReplyBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [replies, setReplies] = useState<Comment[]>(comment.replies ?? []);
  const [showAllReplies, setShowAllReplies] = useState(false);
  const replyRef = useRef<HTMLTextAreaElement>(null);

  const REPLY_LIMIT = 2;
  const visibleReplies = showAllReplies ? replies : replies.slice(0, REPLY_LIMIT);
  const hiddenReplies = replies.length - REPLY_LIMIT;

  async function toggleLike() {
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikesCount(c => wasLiked ? c - 1 : c + 1);
    try {
      await api.post(`/comments/${comment.id}/like`, {});
    } catch {
      setLiked(wasLiked);
      setLikesCount(c => wasLiked ? c + 1 : c - 1);
    }
  }

  function openReply() {
    setShowReply(true);
    setTimeout(() => replyRef.current?.focus(), 0);
  }

  async function submitReply(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!replyBody.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await api.post<{ success: boolean; data: { reply: Comment } }>(
        `/comments/${comment.id}/replies`,
        { body: replyBody.trim() }
      );
      setReplies(prev => [...prev, res.data.reply]);
      setReplyBody('');
      setShowReply(false);
    } catch {
      // keep text so user can retry
    } finally {
      setSubmitting(false);
    }
  }

  const fullName = `${comment.author.first_name} ${comment.author.last_name}`.trim();
  return (
    <div className="_comment_main">
      <div className="_comment_image">
        <a href="/profile" className="_comment_image_link">
          <img src="/images/txt_img.png" alt="" className="_comment_img1" />
        </a>
      </div>
      <div className="_comment_area">
        <div className="_comment_details">
          <div className="_comment_details_top">
            <div className="_comment_name">
              <a href="/profile"><h4 className="_comment_name_title">{fullName}</h4></a>
            </div>
          </div>
          <div className="_comment_status">
            <p className="_comment_status_text"><span>{comment.body}</span></p>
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
          <div className="_comment_reply">
            <div className="_comment_reply_num">
              <ul className="_comment_reply_list">
                <li>
                  <span
                    onClick={toggleLike}
                    style={{ cursor: 'pointer', fontWeight: liked ? 700 : 400, color: liked ? '#4f46e5' : undefined }}
                  >Like.</span>
                </li>
                <li>
                  <span onClick={openReply} style={{ cursor: 'pointer' }}>Reply.</span>
                </li>
                <li><span>Share</span></li>
                <li><span className="_time_link" style={{ maxWidth: '200px', display: 'inline-block', whiteSpace: 'nowrap' }}>{dayjs(comment.created_at).fromNow(true)}</span></li>
              </ul>
            </div>
          </div>
        </div>
        {/* Replies list */}
        {replies.length > 0 && (
          <div style={{ marginTop: 8, paddingLeft: 8 }}>
            {!showAllReplies && hiddenReplies > 0 && (
              <button
                onClick={() => setShowAllReplies(true)}
                className="_previous_comment_txt"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', display: 'block' }}
              >
                View {hiddenReplies} more {hiddenReplies === 1 ? 'reply' : 'replies'}
              </button>
            )}
            {visibleReplies.map(reply => (
              <ReplyItem key={reply.id} reply={reply} />
            ))}
          </div>
        )}
        {showReply && (
            <form onSubmit={submitReply} style={{ marginTop: 10 }}>
              <div className="_feed_inner_comment_box_content">
                <div className="_feed_inner_comment_box_content_image">
                  <img src="/images/comment_img.png" alt="" className="_comment_img" />
                </div>
                <div className="_feed_inner_comment_box_content_txt">
                  <textarea
                    ref={replyRef}
                    className="form-control _comment_textarea"
                    placeholder={`Reply to ${comment.author.first_name}...`}
                    value={replyBody}
                    rows={1}
                    onChange={e => setReplyBody(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        submitReply(e as unknown as React.SyntheticEvent);
                      }
                      if (e.key === 'Escape') {
                        setShowReply(false);
                        setReplyBody('');
                      }
                    }}
                  />
                </div>
                {replyBody.trim() && (
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 8px', color: '#4f46e5', flexShrink: 0 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 14 13">
                      <path fill="currentColor" fillRule="evenodd" d="M6.37 7.879l2.438 3.955a.335.335 0 00.34.162c.068-.01.23-.05.289-.247l3.049-10.297a.348.348 0 00-.09-.35.341.341 0 00-.34-.088L1.75 4.03a.34.34 0 00-.247.289.343.343 0 00.16.347L5.666 7.17 9.2 3.597a.5.5 0 01.712.703L6.37 7.88z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </div>
            </form>
          )}
      </div>
    </div>
  );
}

export default CommentItem;