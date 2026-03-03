import React from 'react'

export default function RestBasic() {

  const [serverTime, setServerTime] = React.useState('')
  const [footballResult, setFootballResult] = React.useState('')

  const showTime = () => {
    fetch('/api/server-time')
      .then(res => res.json())
      .then(result => {
        setServerTime(`${result.hour}:${result.minute}:${result.second}`)
      })
  }

  const showFootball = () => {
    fetch('/api/football-result')
      .then(res => res.text())
      .then(result => setFootballResult(result))
  }

  return (
    <div style={{textAlign:'center'}}>
      <button onClick={showTime}>แสดงเวลา</button>
      <div>{serverTime}</div>
      <br/>
      <button onClick={showFootball}>ผลฟุตบอล</button>
      <div dangerouslySetInnerHTML={{__html: footballResult}}></div>
    </div>
  )
}