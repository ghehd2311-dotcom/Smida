import { container, title, description } from './Home.module.scss'

function Home() {
  return (
    <div className={container}>
      <h1 className={title}>Home</h1>
      <p className={description}>메인 페이지입니다.</p>
    </div>
  )
}

export default Home
