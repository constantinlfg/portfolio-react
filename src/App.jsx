import { useState } from 'react'
import Card from './components/Card'
import Grid from './components/Grid'
import GridItem from './components/GridItem'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Card title="COMPETENCES">
      <Grid id="5">
        <GridItem title="Front">
          <div>Je suis passionné par le dev web</div>
        </GridItem>
      </Grid>
    </Card>
  )
}

export default App
