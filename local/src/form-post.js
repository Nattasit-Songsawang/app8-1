import React from 'react'

export default function FormPost() {

  const [postedData, setPostedData] = React.useState('')
  const form = React.useRef()

  const onSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(form.current)
    const data = Object.fromEntries(formData.entries())

    fetch('/api/form-post', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {'Content-Type':'application/json'}
    })
    .then(res => res.text())
    .then(result => setPostedData(result))
  }

  return (
    <div style={{textAlign:'center'}}>
      <form ref={form} onSubmit={onSubmit}>
        <input name="name" placeholder="ชื่อ"/><br/>
        <input name="email" placeholder="อีเมล"/><br/>
        <textarea name="message" placeholder="ข้อความ"></textarea><br/>
        <button>ส่ง</button>
      </form>
      <div dangerouslySetInnerHTML={{__html: postedData}}></div>
    </div>
  )
}