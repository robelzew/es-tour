import { Card, CardContent } from "@/components/ui/card";

export default function CountryBlog({ posts }) {
  if (!posts) return null;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Travel Blog</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post, i) => (
          <Card key={i} className="overflow-hidden">
            <img
              src={post.img}
              className="h-48 w-full object-cover"
            />
            <CardContent className="p-4 space-y-2">
              <h3 className="font-semibold text-xl">{post.title}</h3>
              <p className="text-gray-600">{post.text}</p>
              <button className="text-blue-600 font-semibold">
                Read more →
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}