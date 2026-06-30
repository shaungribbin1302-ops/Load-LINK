export default function FindLoads() {
  const loads = [
    { id: 1, route: 'Dublin → Cork', price: '€450' },
    { id: 2, route: 'Belfast → Galway', price: '€600' },
    { id: 3, route: 'Cork → Limerick', price: '€300' }
  ]

  return (
    <div style={{ padding: 40 }}>
      <h2>Available Loads</h2>

      {loads.map(load => (
        <div key={load.id} style={styles.card}>
          <h3>{load.route}</h3>
          <p>{load.price}</p>
          <button>Make Offer</button>
        </div>
      ))}
    </div>
  )
}

const styles = {
  card: {
    border: '1px solid #ddd',
    padding: 15,
    marginTop: 10,
    borderRadius: 8
  }
}
