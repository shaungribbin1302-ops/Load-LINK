import { useState } from 'react'

export default function PostLoad() {
  const [pickup, setPickup] = useState('')
  const [delivery, setDelivery] = useState('')

  return (
    <div style={{ padding: 40 }}>
      <h2>Post a Load</h2>

      <input
        placeholder='Pickup location'
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
      />
      <br /><br />

      <input
        placeholder='Delivery location'
        value={delivery}
        onChange={(e) => setDelivery(e.target.value)}
      />
      <br /><br />

      <button onClick={() => alert(pickup + ' → ' + delivery)}>
        Post Load
      </button>
    </div>
  )
}
