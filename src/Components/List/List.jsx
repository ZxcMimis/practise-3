
import "./List.module.scss"

export const List = ({ articles }) => (
  <ul>
    {articles.map(({objectID, created_at, autor, title, url, text, points}) => (
      <li className="item" key = {objectID}>
        <p className="created">{created_at}</p>
        <p className="autor">{autor}</p>
        <h2 className="title">{title}</h2>
        <a className="title" href='url'>{url}</a>
        <p className="text">{text}</p>
        <p className="points" >{points}</p>

      </li>
    ))} 
  </ul>
)