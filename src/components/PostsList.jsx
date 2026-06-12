import { List, Item, Image, Title } from "./PostsList.styled.js";

const placeholder =
  "https://static.vecteezy.com/system/resources/previews/037/359/674/non_2x/loading-error-filled-outline-icon-style-illustration-eps-10-file-vector.jpg";

export function PostsList({ posts }) {
  return (
    <List>
      {posts.map((post) => (
        <Item key={post.id}>
          <Image
            src={post.url}
            alt={post.title}
            onError={(e) => {
              e.target.src = placeholder;
            }}
          />
          <Title>{post.title}</Title>
        </Item>
      ))}
    </List>
  );
}
