import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div style={styles.nav}>
      <h2>LoadLink 🚛</h2>
      <div style={styles.links}>
        <Link to='/'>Home</Link>
        <Link to='/post'>Post Load</Link>
        <Link to='/find'>Find Loads</Link>
      </div>
    </div>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: 20,
    borderBottom: '1px solid #ddd'
  },
  links: {
    display: 'flex',
    gap: 15
  }
}
