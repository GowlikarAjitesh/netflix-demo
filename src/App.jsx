import './App.css'
import PageHeader from './components/pageheader/pageHeader'
import MiddleBlock from './components/middleBlock/middleComponent'
import TrendingNew from './components/trendingNew/trendingNew'
import ArcDesign from './components/arcDesign/ArcDesign'

function App() {

  return (
    <div className="app">
      <PageHeader />
      <MiddleBlock />
      <ArcDesign/>
      <TrendingNew/>
    </div>
  )
}

export default App
