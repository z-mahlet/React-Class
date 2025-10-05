const list = [
  {
    title: 'React',
    url: 'https://reactjs.dev/',
    autor: 'Jordan Walke',
    num_comments: 3,
    points: 4,
    objectID: 0,
  },
  {
    title: 'Redux',
    url: 'https://redux.js.org/',
    autor: 'Dan Abramov, Andrew Clark',
    num_comments: 2,
    points: 5,
    objectID: 1,
  },
];

function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li>
          {item.title}
        </li>
      ))}
    </ul>
  );
}
export default List;