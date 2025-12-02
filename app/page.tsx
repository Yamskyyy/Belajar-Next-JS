import { getLastPost } from './lib/api';
import PostList from './components/PostList';


export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
    <div className="main-heading">  
      <h1 className="title">Welcome to Next.js News!</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio velit ea officia architecto, minus praesentium iste corrupti beatae ad vitae.</p>
    </div>
    <PostList posts={posts} />
    </>
  );
}
