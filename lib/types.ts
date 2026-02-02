// Database types (what Prisma returns)
export interface DatabasePost {
  id: string;
  body: string;
  createdAt: Date;
  likedIds: string[];
  repostIds?: string[];
  views?: number;
  user: {
    id: string;
    name: string;
    username: string;
    image: string | null;
  };
  comments: DatabaseComment[];
}

export interface DatabaseComment {
  id: string;
  body: string;
  createdAt: Date;
  likedIds: string[];
  user: {
    id: string;
    name: string;
    username: string;
    image: string | null;
  };
}

// Component types (what React components expect)
export interface ComponentPost {
  id: string;
  body: string;
  createdAt: string;
  likedIds: string[];
  repostIds?: string[];
  views?: number;
  user: {
    id: string;
    name: string;
    username: string;
    image?: string;
  };
  comments: ComponentComment[];
}

export interface ComponentComment {
  id: string;
  body: string;
  createdAt: string;
  likedIds: string[];
  user: {
    id: string;
    name: string;
    username: string;
    image?: string;
  };
}

// Conversion utilities
export const formatPostForComponent = (post: DatabasePost): ComponentPost => ({
  ...post,
  createdAt: post.createdAt.toISOString(),
  user: {
    ...post.user,
    image: post.user.image || undefined
  },
  comments: post.comments.map(formatCommentForComponent)
});

export const formatCommentForComponent = (comment: DatabaseComment): ComponentComment => ({
  ...comment,
  createdAt: comment.createdAt.toISOString(),
  user: {
    ...comment.user,
    image: comment.user.image || undefined
  }
});
