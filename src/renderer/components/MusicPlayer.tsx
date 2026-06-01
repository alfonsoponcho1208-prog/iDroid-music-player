import React, { useState, useRef, useEffect } from 'react'
import '../styles/MusicPlayer.css'

interface Song {
  id: string
  name: string
  artist: string
  path: string
}

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [songs, setSongs] = useState<Song[]>([])
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(70)

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newSongs: Song[] = Array.from(files).map((file, index) => ({
        id: `song-${Date.now()}-${index}`,
        name: file.name.replace(/\.[^/.]+$/, ''),
        artist: 'Unknown Artist',
        path: URL.createObjectURL(file),
      }))
      setSongs([...songs, ...newSongs])
    }
  }

  const togglePlayPause = () => {
    if (songs.length === 0) return
    if (isPlaying) {
      audioRef.current?.pause()
    } else {
      audioRef.current?.play()
    }
    setIsPlaying(!isPlaying)
  }

  const nextSong = () => {
    if (songs.length === 0) return
    const nextIndex = (currentSongIndex + 1) % songs.length
    setCurrentSongIndex(nextIndex)
    setIsPlaying(true)
  }

  const prevSong = () => {
    if (songs.length === 0) return
    const prevIndex = currentSongIndex === 0 ? songs.length - 1 : currentSongIndex - 1
    setCurrentSongIndex(prevIndex)
    setIsPlaying(true)
  }

  const stopSong = () => {
    audioRef.current?.pause()
    setIsPlaying(false)
    setCurrentTime(0)
    if (audioRef.current) {
      audioRef.current.currentTime = 0
    }
  }

  useEffect(() => {
    if (songs.length > 0 && audioRef.current) {
      audioRef.current.src = songs[currentSongIndex].path
      if (isPlaying) {
        audioRef.current.play()
      }
    }
  }, [currentSongIndex])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', nextSong)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', nextSong)
    }
  }, [currentSongIndex, songs.length])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value)
    setCurrentTime(newTime)
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  const currentSong = songs[currentSongIndex]

  return (
    <div className="music-player">
      <audio ref={audioRef} />

      <div className="display">
        <div className="now-playing">🎵 Now Playing</div>
        <div className="song-info">
          <div className="song-name">{currentSong?.name || 'No song loaded'}</div>
          <div className="artist">{currentSong?.artist || 'Unknown Artist'}</div>
        </div>
        <div className="time-info">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-prev" onClick={prevSong} title="Previous">
          ◄◄
        </button>
        <button className="btn btn-play" onClick={togglePlayPause} title="Play/Pause">
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button className="btn btn-next" onClick={nextSong} title="Next">
          ►►
        </button>
        <button className="btn btn-stop" onClick={stopSong} title="Stop">
          ⏹
        </button>
      </div>

      <div className="analog-controls">
        <div className="slider-container">
          <label>VOL:</label>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
            className="slider"
          />
          <span className="value">{volume}%</span>
        </div>

        <div className="slider-container">
          <label>POS:</label>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
            className="slider"
          />
          <span className="value">{Math.floor(currentTime)}s</span>
        </div>
      </div>

      <div className="file-upload">
        <label htmlFor="file-input" className="upload-btn">
          📁 Load Music
        </label>
        <input
          id="file-input"
          type="file"
          multiple
          accept="audio/mp3,audio/*"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
      </div>

      {songs.length > 0 && (
        <div className="playlist">
          <h3>Playlist ({songs.length})</h3>
          <ul>
            {songs.map((song, index) => (
              <li
                key={song.id}
                className={index === currentSongIndex ? 'active' : ''}
                onClick={() => {
                  setCurrentSongIndex(index)
                  setIsPlaying(true)
                }}
              >
                {index === currentSongIndex && '▶ '}
                {song.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
