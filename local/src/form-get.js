import React from 'react'

export default function FormGet() {

  const [searchResult, setSearchResult] = React.useState('')
  const form = React.useRef()

  const onSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(form.current)
    let params = new URLSearchParams(formData)
    let url = '/api/form-get?' + params

    fetch(url)
      .then(res => res.json())
      .then(result => {
        setSearchResult(
          `ค้นหา ${result.target} ที่ตรงกับ ${result.kw} พบ ${result.results} รายการ`
        )
      })
  }

  return (
    <div style={{textAlign:'center'}}>
      <form ref={form} onSubmit={onSubmit}>
        <select name="target">
          <option value="เว็บ">เว็บ</option>
          <option value="รูปภาพ">รูปภาพ</option>
        </select>
        <input name="kw" type="text"/>
        <button>ค้นหา</button>
      </form>
      <div>{searchResult}</div>
    </div>
  )
}