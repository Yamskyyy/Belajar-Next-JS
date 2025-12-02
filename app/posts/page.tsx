import { getAllPost } from '../lib/api';
import PostList from '../components/PostList'


export default async function Page() {
  const posts = await getAllPost();
  return (
    <>
    <div className="main-heading">  
      <h2 className="title">Daftar Berita</h2>
      <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio velit ea officia architecto, minus praesentium iste corrupti beatae ad vitae.</p>
    </div>
    <PostList posts={posts} />
    </>
  );
}
