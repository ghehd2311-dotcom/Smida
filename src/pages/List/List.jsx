import { Link } from 'react-router'

const scents = [
  'floral',
  'fruity',
  'citrus',
  'herb',
  'woody',
  'musk',
]

function List() {
  return (
    <section>
      <h1>향 목록</h1>

      <ul>
        {scents.map((scent) => (
          <li key={scent}>
            <Link to={`/detail/${scent}`}>{scent}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default List