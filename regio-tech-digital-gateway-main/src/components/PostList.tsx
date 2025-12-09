import PostCard from "./PostCard";

export interface PostListItem {
  id: string;
  title: string;
  description?: string;
  imageSrc?: string;
  date?: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

const PostList = ({ posts }: { posts: PostListItem[] }) => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {posts?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <div
                key={post.id}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <PostCard
                  title={post.title}
                  description={post.description}
                  imageSrc={post.imageSrc}
                  date={post.date}
                  ctaLabel={post.ctaLabel}
                  ctaUrl={post.ctaUrl}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            Noch keine Beiträge für dieses Segment.
          </div>
        )}
      </div>
    </section>
  );
};

export default PostList;
