import React, { useState } from 'react'
import { ReactReader } from 'react-reader'


// TODO: add pdf reader 
function Reader() {
  const [location, setLocation] = useState<string | number>(0)
  return (
    <div style={{ height: '100vh' }}>
      <ReactReader
        url="https://react-reader.metabits.no/files/alice.epub"
        location={location}
        locationChanged={(epubcfi: string) => setLocation(epubcfi)}
        title="Testing"
      />
    </div>
  )
}

export default Reader