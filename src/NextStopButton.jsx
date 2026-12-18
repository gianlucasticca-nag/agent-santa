export default function NextStopButton({ playback }) {
  return (
    <button type="button" onClick={playback.next} disabled={!playback.hasNext}>
      Next stop
    </button>
  )
}
