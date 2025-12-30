function TracklistTable ({ tracklist = [] }) {
  if (!tracklist.length) return null

  return (
    <div>
      <h3>Tracklist</h3>
      <table>
        <thead>
          <tr>
            <th>Pos</th>
            <th>Title</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {tracklist.map((track, index) => (
            <tr key={`${track.position || index}-${track.title || index}`}>
              <td>{track.position}</td>
              <td>{track.title}</td>
              <td>{track.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TracklistTable
