  import { useState, useRef, useEffect } from 'react'
  import './App.css'

  function Main({ song }) {
    return (
      <div id="main">
        <div id="big-image" style={{ backgroundImage: `url(${song.cover})` }}></div>
        <p id="song-name">{song.name}</p>
        <p id="song-artist">{song.artist}</p>
      </div>
    )
  }

  function Control({ song }) {
    const audioRef = useRef()
    const [playing, setPlay] = useState(false)
    const [volume, setVolume] = useState(50)
    const [current, setCurrent] = useState('0:00')
    const [duration, setDuration] = useState('0:00')
    const [progress, setProgress] = useState(0)

    useEffect(() => { if (audioRef.current) audioRef.current.volume = 0.5 }, [])

    useEffect(() => {
      if (!song.src || !audioRef.current) return
      audioRef.current.src = song.src
      audioRef.current.play()
      setPlay(true)
      setCurrent('0:00')
      setDuration('0:00')
    }, [song.src])

    function fmt(s) {
      if (!s || isNaN(s)) return '0:00'
      return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
    }

    function getTempo() {
      if (!audioRef.current) return
      setCurrent(fmt(audioRef.current.currentTime))
      setProgress(audioRef.current.currentTime)
    }

    function togglePlay() {
      if (!song.src) return
      setPlay(!playing)
      playing ? audioRef.current.pause() : audioRef.current.play()
    }

    return (
      <div id="control">
        <div id="playing">
          <div id="music-control">
            <button className="fb" onClick={() => { audioRef.current.currentTime = 0; audioRef.current.pause(); setPlay(false) }}>⏮</button>
            <button id="play-button" onClick={togglePlay}>{playing ? '⏸' : '▶'}</button>
            <button className="fb" onClick={() => { if (audioRef.current.duration) { audioRef.current.currentTime = audioRef.current.duration; setProgress(audioRef.current.duration) } }}>⏭</button>
          </div>
          <div id="duration">
            <span>{current}</span>
            <input type="range" id="time-input" min="0" max={audioRef.current?.duration || 0} step="1"
              value={progress}
              onChange={(e) => { audioRef.current.currentTime = e.target.value; setProgress(Number(e.target.value)) }} />
            <span>{duration}</span>
          </div>
        </div>
        <div id="audio-control">
          <svg id="volume-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
          <input type="range" min="0" max="100" step="1" value={volume}
            onChange={(e) => { setVolume(e.target.value); audioRef.current.volume = e.target.value / 100 }}
            style={{ background: `linear-gradient(to right, #1db954 ${volume}%, #4d4d4d ${volume}%)` }} />
        </div>
        <audio onTimeUpdate={getTempo} onLoadedMetadata={() => setDuration(fmt(audioRef.current.duration))} ref={audioRef} />
      </div>
    )
  }

  function App() {
    const song = { name: 'Novacane', artist: 'Frank Ocean', src: '/novacane.mp3', cover: '/novacane.jpg' }

    return (
      <>
        <Main song={song} />
        <Control song={song} />
      </>
    )
  }

  export default App
