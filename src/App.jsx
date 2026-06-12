import { usePost } from "./components/usePost.js";
import { PostsList } from "./components/PostsList.jsx";
import { LoadMoreBtn } from "./components/loadMoreBtn.jsx";

import { ResetBtn } from "./components/ResetBtn.styled.js";

function App() {
  const { post, isLoading, loadMore, hasMore, resetPosts } = usePost();

  return (
    <>
      <ResetBtn onClick={resetPosts}>Reset</ResetBtn>

      {isLoading && <p>Loading...</p>}

      <PostsList posts={post} />

      {hasMore ? <LoadMoreBtn onClick={loadMore} /> : <p>You are in the end</p>}
    </>
  );
}

export default App;
